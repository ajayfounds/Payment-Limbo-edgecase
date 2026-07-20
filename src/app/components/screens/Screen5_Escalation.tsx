import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Clock, ArrowRight } from 'lucide-react';

interface ScreenProps {
  onSupport?: () => void;
}

export function Screen5_Escalation({ onSupport }: ScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0 }}
      className="h-full flex flex-col p-6 bg-white"
    >
      <div className="flex-1">
        <h1 className="text-2xl font-semibold text-slate-900 mb-6">It's taking longer than expected</h1>
        <p className="text-slate-500 mb-8 leading-relaxed">
          The bank hasn't responded yet. Since it's been over 5 minutes, our support team can now help investigate this transaction directly.
        </p>
        <div className="bg-slate-50 rounded-xl p-4 mb-8 border border-slate-100">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-3">Transaction Details</div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-600 text-sm">Amount</span>
            <span className="font-medium text-slate-900">₹450.00</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-600 text-sm">To</span>
            <span className="font-medium text-slate-900">Swiggy Instamart</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600 text-sm">Ref ID</span>
            <span className="font-mono text-xs text-slate-500 bg-slate-200 px-1.5 py-0.5 rounded">UPI-928374</span>
          </div>
        </div>
        <div className="flex items-start gap-4 p-4 rounded-xl bg-blue-50 border border-blue-100">
          <Clock className="text-blue-600 mt-1" size={20} />
          <div>
            <h3 className="font-medium text-slate-900 text-sm">Priority Support</h3>
            <p className="text-xs text-slate-600 mt-1">Current response time: <span className="font-semibold text-blue-700">~2 mins</span></p>
          </div>
        </div>
      </div>
      <button 
        onClick={onSupport}
        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-blue-200"
      >
        <MessageSquare size={18} />
        Chat with Support
        <ArrowRight size={16} className="opacity-60" />
      </button>
    </motion.div>
  );
}
