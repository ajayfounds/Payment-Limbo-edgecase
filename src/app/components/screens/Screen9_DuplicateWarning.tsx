import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, ArrowRight } from 'lucide-react';

interface ScreenProps {
  onContinue?: () => void;
  onCancel?: () => void;
}

export function Screen9_DuplicateWarning({ onContinue, onCancel }: ScreenProps) {
  return (
    <div className="h-full flex flex-col p-6 bg-white justify-center items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="w-full max-w-sm"
      >
        <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-6 mx-auto">
          <AlertTriangle className="text-amber-500" size={32} />
        </div>
        <h2 className="text-xl font-bold text-slate-900 text-center mb-3">Potential Duplicate Payment</h2>
        <p className="text-slate-500 text-center text-sm mb-8 leading-relaxed">
          You attempted a similar payment of <strong>₹450.00</strong> to <strong>Swiggy Instamart</strong> just a moment ago. Please check your bank statement before proceeding.
        </p>
        <div className="space-y-3">
          <button 
            onClick={onCancel}
            className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-medium shadow-lg active:scale-[0.98] transition-transform"
          >
            Wait, let me check
          </button>
          <button 
            onClick={onContinue}
            className="w-full py-3.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-medium hover:bg-slate-50 transition-colors"
          >
            Yes, send again
          </button>
        </div>
      </motion.div>
    </div>
  );
}
