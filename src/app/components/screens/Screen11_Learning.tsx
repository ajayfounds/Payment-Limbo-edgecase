import React from 'react';
import { motion } from 'motion/react';
import { Lightbulb, Check, ArrowRight } from 'lucide-react';

interface ScreenProps {
  onHome?: () => void;
}

export function Screen11_Learning({ onHome }: ScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="h-full flex flex-col p-6 bg-white"
    >
      <div className="flex-1">
        <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center mb-6 text-yellow-600">
          <Lightbulb size={24} />
        </div>
        <h1 className="text-xl font-bold text-slate-900 mb-4">If this happens again...</h1>
        <p className="text-slate-500 text-sm mb-8">Delays are rare but normal. Here is a quick guide to stay safe next time.</p>
        <div className="space-y-6">
          <Tip title="Don't panic" text="Your money is never lost. It's either with the bank or the recipient." />
          <Tip title="Wait before retrying" text="Give it at least 15 minutes to avoid double deductions." />
          <Tip title="Check the status here" text="We always show the real-time status directly from the bank." />
        </div>
      </div>
      <button 
        onClick={onHome}
        className="w-full py-3.5 bg-slate-50 text-slate-900 font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
      >
        Back to Home
        <ArrowRight size={16} />
      </button>
    </motion.div>
  );
}

function Tip({ title, text }: { title: string, text: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Check size={14} className="text-green-600" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-1">{title}</h3>
        <p className="text-xs text-slate-500 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}
