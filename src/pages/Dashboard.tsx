import React from 'react';
import { useStore } from '@/hooks/useStore';
import SectionCard from '@/components/SectionCard';
import { Button } from '@/components/ui/button';
import { Download, Share2, Anchor, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { sections, loading } = useStore();

  const totalProgress = Math.round(
    sections.reduce((acc, curr) => acc + curr.completionStatus, 0) / (sections.length || 1)
  );

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-500 flex flex-col items-center gap-3">
        <Anchor className="w-8 h-8 text-[#1a2744] animate-pulse" />
        <p>Loading your Legacy Vault...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            Your Legacy Vault
          </h1>
          <p className="text-slate-500 mt-1">
            {totalProgress < 100
              ? `${totalProgress}% complete — keep going, your family will thank you.`
              : '✓ Your Legacy Vault is complete. Review it anytime.'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-slate-300">
            <Share2 className="w-4 h-4 mr-2" />
            Invite Contact
          </Button>
          <Button className="bg-[#1a2744] hover:bg-[#2d4a7a] text-white">
            <Download className="w-4 h-4 mr-2" />
            Export Vault
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <TrendingUp className="w-4 h-4 text-amber-500" />
            Vault Completion
          </div>
          <span className="text-2xl font-bold text-[#1a2744]">{totalProgress}%</span>
        </div>
        <div className="bg-slate-100 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${totalProgress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-[#1a2744] to-amber-500"
          />
        </div>
      </div>

      {/* Section Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sections.map((section, i) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <SectionCard section={section} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
