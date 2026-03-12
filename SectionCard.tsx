import React from 'react';
import { Link } from 'react-router-dom';
import { SectionData } from '@/types';
import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Wallet, 
  Home, 
  Baby, 
  Cat, 
  Scale, 
  Laptop, 
  Heart,
  FileText
} from 'lucide-react';

const icons = {
  medical: Stethoscope,
  financial: Wallet,
  household: Home,
  kids: Baby,
  pets: Cat,
  legal: Scale,
  digital: Laptop,
  wishes: Heart,
};

const SectionCard: React.FC<{ section: SectionData }> = ({ section }) => {
  const Icon = icons[section.type] || FileText;
  const isWishes = section.type === 'wishes';

  return (
    <Link to={`/sections/${section.id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        className={`h-full p-6 rounded-xl border transition-all ${
          isWishes 
            ? 'bg-emerald-50 border-emerald-100 hover:border-emerald-200 hover:shadow-emerald-100/50' 
            : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
        }`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-lg ${
            isWishes ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
          }`}>
            <Icon className="w-6 h-6" />
          </div>
          {section.completionStatus > 0 && (
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              section.completionStatus === 100 
                ? 'bg-green-100 text-green-700'
                : 'bg-slate-100 text-slate-600'
            }`}>
              {section.completionStatus}%
            </span>
          )}
        </div>
        
        <h3 className={`text-lg font-semibold mb-1 ${
          isWishes ? 'text-emerald-900' : 'text-slate-900'
        }`}>
          {section.title}
        </h3>
        
        <p className={`text-sm ${
          isWishes ? 'text-emerald-600' : 'text-slate-500'
        }`}>
          {section.lastUpdated 
            ? `Updated ${new Date(section.lastUpdated).toLocaleDateString()}`
            : 'Not started'}
        </p>
      </motion.div>
    </Link>
  );
};

export default SectionCard;
