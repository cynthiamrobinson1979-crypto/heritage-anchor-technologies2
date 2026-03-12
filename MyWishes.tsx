import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '@/hooks/useStore';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Save, Lock, Heart } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';

export default function MyWishes() {
  const navigate = useNavigate();
  const { sections, updateSection } = useStore();
  const section = sections.find(s => s.id === 'wishes');
  const [isSaving, setIsSaving] = useState(false);

  const { register, handleSubmit } = useForm({
    defaultValues: section?.data || {}
  });

  if (!section) return <div>Loading...</div>;

  const onSubmit = async (data: any) => {
    setIsSaving(true);
    await updateSection('wishes', data);
    setIsSaving(false);
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto bg-emerald-50 min-h-screen p-8 font-serif">
      <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" onClick={() => navigate('/')} className="text-emerald-800 hover:bg-emerald-100">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
        <h1 className="text-3xl font-serif text-emerald-900 flex items-center gap-2">
          <Heart className="w-6 h-6 text-emerald-600 fill-emerald-600" />
          My Wishes
        </h1>
        <Button onClick={handleSubmit(onSubmit)} disabled={isSaving} className="bg-emerald-700 hover:bg-emerald-800 text-white">
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? 'Saving...' : 'Save Wishes'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Intro Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100"
          >
            <p className="text-lg text-emerald-800 italic leading-relaxed">
              "Take your time with this one. There's no rush. This is your space to share your final wishes, 
              preferences, and love with your family. It's not just about logistics; it's about peace of mind for them."
            </p>
          </motion.div>

          {/* Form Sections */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100 space-y-6"
          >
            <h2 className="text-xl font-serif text-emerald-900 border-b border-emerald-100 pb-2">Final Arrangements</h2>
            
            <div>
              <label className="block text-sm font-medium text-emerald-800 mb-2">I prefer to be...</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 p-3 border border-emerald-200 rounded-lg cursor-pointer hover:bg-emerald-50">
                  <input type="radio" value="burial" {...register('burialPreference')} className="text-emerald-600 focus:ring-emerald-500" />
                  <span className="text-emerald-900">Buried</span>
                </label>
                <label className="flex items-center gap-2 p-3 border border-emerald-200 rounded-lg cursor-pointer hover:bg-emerald-50">
                  <input type="radio" value="cremation" {...register('burialPreference')} className="text-emerald-600 focus:ring-emerald-500" />
                  <span className="text-emerald-900">Cremated</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-emerald-800 mb-1">Preferred Funeral Home (if any)</label>
              <input {...register('funeralHome.name')} className="w-full p-2 border-emerald-200 rounded-md focus:ring-emerald-500 focus:border-emerald-500" placeholder="Name of funeral home" />
            </div>

            <div>
              <label className="block text-sm font-medium text-emerald-800 mb-1">Service Preferences</label>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" {...register('servicePreferences.religious')} className="rounded text-emerald-600 focus:ring-emerald-500" />
                  <span className="text-emerald-900">I would like a religious service</span>
                </label>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-emerald-800 mb-1">Songs or Hymns</label>
              <textarea {...register('servicePreferences.songs')} className="w-full p-2 border-emerald-200 rounded-md focus:ring-emerald-500 focus:border-emerald-500" rows={3} placeholder="List any specific songs..." />
            </div>
          </motion.div>
        </div>

        {/* Sidebar: Sealed Letter */}
        <div className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-emerald-100 p-6 rounded-2xl border border-emerald-200 sticky top-8"
          >
            <div className="flex items-center gap-2 mb-4 text-emerald-800">
              <Lock className="w-5 h-5" />
              <h3 className="font-serif font-bold">Sealed Letter</h3>
            </div>
            <p className="text-sm text-emerald-700 mb-4">
              Write a private message to your loved ones. This is encrypted and stored securely.
            </p>
            <textarea 
              {...register('personalLetter')} 
              className="w-full p-4 bg-white/50 border-emerald-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 min-h-[200px] font-handwriting text-emerald-900 placeholder:text-emerald-400"
              placeholder="My dearest family..."
            />
            <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Encrypted at rest
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
