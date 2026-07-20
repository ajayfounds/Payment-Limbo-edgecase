import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Loader2 } from 'lucide-react';

interface ScreenProps {
  onNext?: () => void;
}

export function Screen1_FailureEntry({ onNext }: ScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50"
    >
      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        <div className="relative">
          <motion.div 
            animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-blue-100 rounded-full blur-xl"
          />
          <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100">
            <Loader2 className="w-10 h-10 text-blue-600 animate-[spin_3s_linear_infinite]" />
          </div>
        </div>

        <div className="space-y-3 max-w-xs">
          <h1 className="text-xl font-semibold text-slate-800 tracking-tight">
            We're checking your payment
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed">
            The bank hasn't confirmed the status yet. This usually takes a few seconds. Your money is safe.
          </p>
        </div>
      </div>

      <div className="w-full pb-8">
        <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck size={14} />
          <span>Secured by UPI</span>
        </div>
        <button 
          onClick={onNext}
          className="mt-8 text-xs text-blue-400 font-medium opacity-50 hover:opacity-100 transition-opacity"
        >
          Dev: Simulate Update
        </button>
      </div>
    </motion.div>
  );
}
