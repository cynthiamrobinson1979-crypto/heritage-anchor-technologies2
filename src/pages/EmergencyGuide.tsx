import React, { useState } from 'react';
import { useStore } from '@/hooks/useStore';
import { Button } from '@/components/ui/button';
import { ai, MODELS } from '@/lib/gemini';
import { FileText, Download, Printer, Sparkles, Loader2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { motion } from 'framer-motion';

export default function EmergencyGuide() {
  const { sections } = useStore();
  const [guideContent, setGuideContent] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateGuide = async () => {
    setIsGenerating(true);
    try {
      // Prepare data for the prompt
      const dataSummary = sections.map(s => `${s.title}: ${JSON.stringify(s.data)}`).join('\n');
      
      const prompt = `Create a compassionate, clear, step-by-step Emergency Guide for my family based on the following data.
      Structure it with:
      1. Immediate Actions (First Hour)
      2. Key Contacts
      3. Critical Information (Medical, Financial)
      4. My Final Wishes (if applicable)
      
      Data:
      ${dataSummary}
      
      Tone: Calm, reassuring, organized. Use markdown formatting.`;

      const result = await ai.models.generateContent({
        model: MODELS.PRO,
        contents: prompt,
      });
      setGuideContent(result.text || "No content generated.");
    } catch (error) {
      console.error("Error generating guide:", error);
      setGuideContent("Error generating guide. Please try again.");
    }
    setIsGenerating(false);
  };

  const handleDownloadPDF = () => {
    if (!guideContent) return;
    const doc = new jsPDF();
    
    // Simple text split for now - a real app would use html2canvas or better PDF generation
    const splitText = doc.splitTextToSize(guideContent.replace(/[#*]/g, ''), 180);
    let y = 20;
    
    doc.setFontSize(20);
    doc.text("Emergency Family Guide", 105, y, { align: "center" });
    y += 15;
    
    doc.setFontSize(12);
    splitText.forEach((line: string) => {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, 15, y);
      y += 7;
    });
    
    doc.save("Emergency_Guide.pdf");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Emergency Guide Generator</h1>
        <Button onClick={generateGuide} disabled={isGenerating} className="bg-blue-600 hover:bg-blue-700">
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Guide with AI
            </>
          )}
        </Button>
      </div>

      {!guideContent && !isGenerating && (
        <div className="bg-white p-12 rounded-xl border border-slate-200 text-center text-slate-500">
          <FileText className="w-16 h-16 mx-auto mb-4 text-slate-300" />
          <h3 className="text-lg font-medium text-slate-900">No Guide Generated Yet</h3>
          <p className="mt-2">Click the button above to have Gemini AI analyze your binder and create a step-by-step guide for your family.</p>
        </div>
      )}

      {isGenerating && (
        <div className="bg-white p-12 rounded-xl border border-slate-200 text-center space-y-4">
          <Loader2 className="w-12 h-12 mx-auto text-blue-600 animate-spin" />
          <h3 className="text-lg font-medium text-slate-900">Analyzing your binder...</h3>
          <p className="text-slate-500">Gemini is organizing your information into a clear action plan.</p>
        </div>
      )}

      {guideContent && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
            <h2 className="font-semibold text-slate-700">Preview</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => window.print()}>
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownloadPDF}>
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
          <div className="p-8 prose prose-slate max-w-none">
            <pre className="whitespace-pre-wrap font-sans text-sm">{guideContent}</pre>
          </div>
        </motion.div>
      )}
    </div>
  );
}
