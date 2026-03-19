import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import * as sgMail from "@sendgrid/mail";
import Stripe from "stripe";

admin.initializeApp();

// ─── Stripe ───────────────────────────────────────────────────────────────────
const stripeSecret = functions.config().stripe?.secret;
const stripe = stripeSecret
    ? new Stripe(stripeSecret, { apiVersion: "2022-11-15" })
    : null;

// Map plan names to Stripe Price IDs.
// After creating products in your Stripe Dashboard, update these via:
//   npx firebase functions:config:set stripe.premium_price_id="price_xxx"
const PRICE_IDS: Record<string, string> = {
    premium: functions.config().stripe?.premium_price_id || "price_REPLACE_PREMIUM",
    platinum: functions.config().stripe?.platinum_price_id || "price_REPLACE_PLATINUM",
};

// ─── SendGrid ─────────────────────────────────────────────────────────────────
const sendgridKey = functions.config().sendgrid?.key;
if (sendgridKey) {
    sgMail.setApiKey(sendgridKey);
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. Create Stripe Checkout Session (callable from the frontend)
// ─────────────────────────────────────────────────────────────────────────────
export const createCheckoutSession = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "You must be logged in to subscribe.");
    }
    if (!stripe) {
        throw new functions.https.HttpsError(
            "failed-precondition",
            "Stripe is not configured on this server."
        );
    }

    const plan: string = data.plan || "premium";
    const priceId = PRICE_IDS[plan];
    if (!priceId || priceId.startsWith("price_REPLACE")) {
        throw new functions.https.HttpsError(
            "failed-precondition",
            `No Stripe Price ID configured for plan: ${plan}. Set it via firebase functions:config:set.`
        );
    }

    const appUrl = data.appUrl || "https://studio-9949639689-adce9.web.app";

    const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        payment_method_types: ["card"],
        client_reference_id: context.auth.uid,
        customer_email: context.auth.token.email || undefined,
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${appUrl}/dashboard?payment=success`,
        cancel_url: `${appUrl}/pricing`,
        metadata: {
            userId: context.auth.uid,
            plan,
        },
    });

    return { url: session.url };
});

// ─────────────────────────────────────────────────────────────────────────────
// 2. Stripe Webhook — activates subscription after successful payment
// ─────────────────────────────────────────────────────────────────────────────
export const stripeWebhook = functions.https.onRequest(async (req, res) => {
    const webhookSecret = functions.config().stripe?.webhook_secret;
    let event: Stripe.Event;

    if (!stripe) {
        res.status(500).json({ error: "Stripe not configured" });
        return;
    }

    // Verify webhook signature in production
    if (webhookSecret) {
        const sig = req.headers["stripe-signature"] as string;
        try {
            event = stripe.webhooks.constructEvent(
                (req as any).rawBody,
                sig,
                webhookSecret
            );
        } catch (err: any) {
            console.error("Webhook signature verification failed:", err.message);
            res.status(400).send(`Webhook Error: ${err.message}`);
            return;
        }
    } else {
        // No secret set — accept without verification (dev/test only)
        console.warn("No webhook secret set — skipping signature verification.");
        event = req.body as Stripe.Event;
    }

    const db = admin.firestore();

    switch (event.type) {
        case "checkout.session.completed": {
            const session = event.data.object as Stripe.Checkout.Session;
            const userId = session.client_reference_id;
            const plan = session.metadata?.plan || "premium";

            if (userId) {
                await db.collection("users").doc(userId).update({
                    subscriptionTier: plan,
                    subscriptionExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
                    stripeCustomerId: session.customer,
                    stripeSubscriptionId: session.subscription,
                });
                console.log(`✅ Subscription activated for user ${userId} → ${plan}`);

                // Send confirmation email
                if (sendgridKey) {
                    const userDoc = await db.collection("users").doc(userId).get();
                    const userData = userDoc.data();
                    if (userData?.email) {
                        await sgMail.send({
                            to: userData.email,
                            from: "noreply@heritageanchor.com",
                            subject: "Welcome to Heritage Anchor Premium!",
                            html: `
                                <p>Hello ${userData.displayName},</p>
                                <p>Your Heritage Anchor <strong>${plan}</strong> subscription is now active.</p>
                                <p>Your Legacy Vault is fully unlocked. <a href="https://studio-9949639689-adce9.web.app/dashboard">Access your vault →</a></p>
                                <p>Thank you for trusting us with your family's legacy.</p>
                            `,
                        });
                    }
                }
            }
            break;
        }

        case "customer.subscription.deleted": {
            // Subscription cancelled or expired — downgrade to free
            const subscription = event.data.object as Stripe.Subscription;
            const userId = subscription.metadata?.userId;
            if (userId) {
                await db.collection("users").doc(userId).update({
                    subscriptionTier: "free",
                    subscriptionExpiry: null,
                });
                console.log(`⬇️ Subscription cancelled for user ${userId}`);
            }
            break;
        }

        default:
            console.log(`Unhandled Stripe event: ${event.type}`);
    }

    res.json({ received: true });
});

// ─────────────────────────────────────────────────────────────────────────────
// 3. Daily Wellness Check Cron
// ─────────────────────────────────────────────────────────────────────────────
export const dailyWellnessCheck = functions.pubsub
    .schedule("every 24 hours")
    .onRun(async (_context) => {
        if (!sendgridKey) {
            console.warn("SendGrid key not configured — skipping wellness check emails.");
            return;
        }

        const db = admin.firestore();
        const now = new Date();

        const usersSnap = await db.collection("users")
            .where("conditionalReleaseEnabled", "==", true)
            .get();

        for (const doc of usersSnap.docs) {
            const data = doc.data();
            if (!data.lastActiveAt) continue;

            const lastActive = new Date(data.lastActiveAt);
            const thresholdDays = data.wellnessCheckThreshold || 3;
            const diffInDays = (now.getTime() - lastActive.getTime()) / (1000 * 3600 * 24);

            if (diffInDays > thresholdDays) {
                // Avoid re-sending within 24 hours
                if (data.lastWellnessCheckSentAt) {
                    const lastSent = new Date(data.lastWellnessCheckSentAt);
                    const hoursSince = (now.getTime() - lastSent.getTime()) / (1000 * 3600);
                    if (hoursSince < 24) continue;
                }

                await sgMail.send({
                    to: data.email,
                    from: "noreply@heritageanchor.com",
                    subject: "Heritage Anchor | Wellness Check",
                    html: `
                        <p>Hello ${data.displayName},</p>
                        <p>We haven't seen you in ${Math.floor(diffInDays)} days. Please log in to confirm you're okay.</p>
                        <p><a href="https://studio-9949639689-adce9.web.app">Log in to Heritage Anchor →</a></p>
                    `,
                });

                await doc.ref.update({ lastWellnessCheckSentAt: now.toISOString() });
                console.log(`📧 Wellness check sent to ${data.email}`);
            }
        }
    });
