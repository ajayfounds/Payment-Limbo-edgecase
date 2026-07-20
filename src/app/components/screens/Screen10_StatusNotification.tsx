import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, X } from 'lucide-react';

interface ScreenProps {
  onClick?: () => void;
}

export function Screen10_StatusNotification({ onClick }: ScreenProps) {
  return (
    <div className="h-full w-full bg-slate-200 relative overflow-hidden" onClick={onClick}>
      <div className="absolute inset-0 p-4 opacity-50 pointer-events-none">
        <div className="w-full h-32 bg-white rounded-2xl mb-4 shadow-sm"></div>
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[1,2,3,4,5,6,7,8].map(i => (
            <div key={i} className="aspect-square bg-white rounded-2xl shadow-sm"></div>
          ))}
        </div>
        <div className="w-full h-40 bg-white rounded-2xl shadow-sm"></div>
      </div>
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="absolute top-4 left-4 right-4 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex gap-4 z-50 cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
          <ShieldCheck className="text-blue-500" size={20} />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-slate-900">Payment Update</h3>
          <p className="text-xs text-slate-500 mt-0.5 leading-snug">
            We're still monitoring your payment to Swiggy. No action needed from you.
          </p>
        </div>
        <button className="text-slate-400 hover:text-slate-600 self-start">
          <X size={16} />
        </button>
      </motion.div>
    </div>
  );
}
