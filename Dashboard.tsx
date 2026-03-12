import React from 'react';
import { useStore } from '@/hooks/useStore';
import SectionCard from '@/components/SectionCard';
import { Button } from '@/components/ui/button';
import { Plus, Download, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { sections, loading } = useStore();

  const totalProgress = Math.round(
    sections.reduce((acc, curr) => acc + curr.completionStatus, 0) / sections.length
  );

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading your binder...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Your family's emergency binder is {totalProgress}% complete.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Share2 className="w-4 h-4 mr-2" />
            Invite Contact
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Export Binder
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-100 rounded-full h-4 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${totalProgress}%` }}
          className="bg-slate-900 h-full rounded-full"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sections.map((section) => (
          <SectionCard key={section.id} section={section} />
        ))}
      </div>
    </div>
  );
}
