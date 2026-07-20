import React from 'react';
import { motion } from 'motion/react';
import { Bell, AlertTriangle } from 'lucide-react';

interface ScreenProps {
  onNotify?: () => void;
  onEscalate?: () => void;
  onRefund?: () => void;
}

export function Screen4_SmartWaiting({ onNotify, onEscalate, onRefund }: ScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="h-full flex flex-col p-6 bg-slate-50"
    >
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
        <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-2">
          <AlertTriangle className="text-amber-500" size={32} />
        </div>
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-800">Still waiting for update</h2>
          <p className="text-slate-500 text-sm leading-relaxed max-w-[280px] mx-auto">
            Please avoid making the payment again. Retrying now might result in a duplicate deduction from your account.
          </p>
        </div>
        <button 
          onClick={onNotify}
          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 shadow-sm rounded-full text-sm font-medium text-slate-700 active:bg-slate-50 transition-colors"
        >
          <Bell size={16} className="text-blue-500" />
          Notify me when updated
        </button>
      </div>
      <div className="w-full space-y-3">
        <p className="text-xs text-center text-slate-400 mb-2">Dev: Simulate Outcomes</p>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={onEscalate}
            className="py-3 px-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-colors"
          >
            Long Wait (Escalate)
          </button>
          <button 
            onClick={onRefund}
            className="py-3 px-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-colors"
          >
            Payment Failed (Refund)
          </button>
        </div>
      </div>
    </motion.div>
  );
}
