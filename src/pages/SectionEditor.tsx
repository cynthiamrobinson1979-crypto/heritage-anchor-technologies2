import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '@/hooks/useStore';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Save, Sparkles, Upload } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { ai, MODELS } from '@/lib/gemini';
import { motion } from 'framer-motion';
import FileUpload from '@/components/FileUpload';

export default function SectionEditor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { sections, updateSection } = useStore();
  const section = sections.find(s => s.id === id);
  const [isSaving, setIsSaving] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: section?.data || {}
  });

  if (!section) {
    return <div>Section not found</div>;
  }

  const onSubmit = async (data: any) => {
    setIsSaving(true);
    // Simulate file upload by storing metadata
    const fileMetadata = files.map(f => ({ name: f.name, size: f.size, type: f.type }));
    await updateSection(section.id, { ...data, files: fileMetadata });
    setIsSaving(false);
    navigate('/');
  };

  const handleAiAssist = async () => {
    setIsAiLoading(true);
    try {
      const prompt = `I am filling out a ${section.title} section for my emergency binder. 
      What are the most critical pieces of information I should include? 
      Provide a concise list of 3-5 items.`;
      
      const result = await ai.models.generateContent({
        model: MODELS.FLASH,
        contents: prompt,
      });
      setAiSuggestion(result.text || "No suggestion generated.");
    } catch (error) {
      console.error("AI Error:", error);
      setAiSuggestion("Could not get AI suggestions at this time.");
    }
    setIsAiLoading(false);
  };

  const handleFileUpload = (file: File) => {
    setFiles(prev => [...prev, file]);
  };

  const handleRemoveFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => navigate('/')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
        <h1 className="text-2xl font-bold text-slate-900">{section.title}</h1>
        <Button onClick={handleSubmit(onSubmit)} disabled={isSaving}>
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? 'Saving...' : 'Save'}
        </Button>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">Details</h2>
          <Button variant="outline" size="sm" onClick={handleAiAssist} disabled={isAiLoading}>
            <Sparkles className="w-4 h-4 mr-2 text-purple-600" />
            {isAiLoading ? 'Thinking...' : 'AI Suggestions'}
          </Button>
        </div>

        {aiSuggestion && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-purple-50 p-4 rounded-lg mb-6 border border-purple-100 text-sm text-purple-800"
          >
            <h3 className="font-semibold mb-2 flex items-center">
              <Sparkles className="w-4 h-4 mr-2" />
              Gemini Suggests:
            </h3>
            <div className="prose prose-sm prose-purple">
              {aiSuggestion}
            </div>
          </motion.div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Dynamic Fields based on Section Type */}
          {section.type === 'medical' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Primary Care Physician</label>
                  <input {...register('primaryCare.name')} className="w-full p-2 border rounded-md" placeholder="Dr. Name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                  <input {...register('primaryCare.phone')} className="w-full p-2 border rounded-md" placeholder="555-0123" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Allergies (comma separated)</label>
                <textarea {...register('allergies')} className="w-full p-2 border rounded-md" placeholder="Peanuts, Penicillin..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Current Medications</label>
                <textarea {...register('medications')} className="w-full p-2 border rounded-md" placeholder="List medications and dosages..." rows={3} />
              </div>
            </>
          )}

          {section.type === 'financial' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Primary Bank</label>
                  <input {...register('banks.0.name')} className="w-full p-2 border rounded-md" placeholder="Bank Name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Account Type</label>
                  <select {...register('banks.0.accountType')} className="w-full p-2 border rounded-md">
                    <option value="checking">Checking</option>
                    <option value="savings">Savings</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Insurance Policies</label>
                <textarea {...register('insurancePolicies')} className="w-full p-2 border rounded-md" placeholder="List policies and numbers..." rows={3} />
              </div>
            </>
          )}

          {section.type === 'household' && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Home Address</label>
                <input {...register('address')} className="w-full p-2 border rounded-md" placeholder="123 Main St" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">WiFi Network (SSID)</label>
                  <input {...register('wifi.ssid')} className="w-full p-2 border rounded-md" placeholder="MyWiFi" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">WiFi Password</label>
                  <input {...register('wifi.password')} className="w-full p-2 border rounded-md" placeholder="Password123" />
                </div>
              </div>
            </>
          )}

          {/* Fallback for other sections */}
          {!['medical', 'financial', 'household'].includes(section.type) && (
            <div className="space-y-4">
              <p className="text-slate-500 italic text-sm">
                Specific fields for {section.title} are being configured. Use the notes field below.
              </p>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Notes & Details</label>
                <textarea {...register('notes')} className="w-full p-2 border rounded-md" placeholder={`Add details for ${section.title}...`} rows={6} />
              </div>
            </div>
          )}

          {/* Document Upload Section */}
          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-lg font-medium text-slate-900 mb-4">Documents</h3>
            <FileUpload onUpload={handleFileUpload} files={files} onRemove={handleRemoveFile} />
          </div>
        </form>
      </div>
    </div>
  );
}
