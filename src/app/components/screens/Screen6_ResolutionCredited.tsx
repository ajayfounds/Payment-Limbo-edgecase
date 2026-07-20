import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';

interface ScreenProps {
  onClose?: () => void;
}

export function Screen6_ResolutionCredited({ onClose }: ScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0 }}
      className="h-full flex flex-col items-center bg-white p-6"
    >
      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle2 className="text-green-500 w-10 h-10" />
        </motion.div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Payment Successful</h1>
        <p className="text-slate-500 text-sm mb-8">The money has reached the recipient.</p>
        <div className="w-full bg-slate-50 rounded-2xl p-6 mb-8">
          <div className="flex flex-col items-center pb-6 border-b border-slate-200">
            <span className="text-3xl font-bold text-slate-900">₹450.00</span>
            <span className="text-xs text-slate-400 mt-1 uppercase tracking-wide">Paid Successfully</span>
          </div>
          <div className="pt-4 flex justify-between items-center">
            <span className="text-sm text-slate-500">To</span>
            <span className="text-sm font-medium text-slate-900">Swiggy Instamart</span>
          </div>
          <div className="pt-2 flex justify-between items-center">
            <span className="text-sm text-slate-500">Time</span>
            <span className="text-sm font-medium text-slate-900">10:48 AM</span>
          </div>
        </div>
      </div>
      <button 
        onClick={onClose}
        className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-shadow active:scale-[0.98]"
      >
        Done
      </button>
    </motion.div>
  );
}
