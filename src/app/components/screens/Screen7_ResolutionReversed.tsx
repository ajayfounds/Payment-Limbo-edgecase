import React from 'react';
import { motion } from 'motion/react';
import { RefreshCw, ShieldCheck } from 'lucide-react';

interface ScreenProps {
  onRetry?: () => void;
}

export function Screen7_ResolutionReversed({ onRetry }: ScreenProps) {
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
          className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6"
        >
          <ShieldCheck className="text-blue-500 w-10 h-10" />
        </motion.div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Money refunded</h1>
        <p className="text-slate-500 text-sm mb-8 text-center max-w-xs">
          The payment failed, but your money has been instantly credited back to your account.
        </p>
        <div className="w-full bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
          <div className="flex justify-between items-center mb-4">
            <span className="text-slate-600 text-sm">Refund Amount</span>
            <span className="font-bold text-slate-900 text-lg">+ ₹450.00</span>
          </div>
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Original Transaction</span>
            <span>Failed</span>
          </div>
        </div>
      </div>
      <div className="w-full space-y-3">
        <button 
          onClick={onRetry}
          className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-medium shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          <RefreshCw size={18} />
          Retry Payment
        </button>
        <button className="w-full py-3.5 text-slate-500 font-medium text-sm hover:text-slate-800 transition-colors">
          Close
        </button>
      </div>
    </motion.div>
  );
}
