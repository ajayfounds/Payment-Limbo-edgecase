import React from 'react';
import { motion } from 'motion/react';
import { Check, Clock, HelpCircle } from 'lucide-react';

interface ScreenProps {
  onExplain?: () => void;
  onNext?: () => void;
}

export function Screen2_Timeline({ onExplain, onNext }: ScreenProps) {
  const steps = [
    { title: "Payment initiated", time: "10:42 AM", status: "completed" },
    { title: "Sent to bank", time: "10:42 AM", status: "completed" },
    { title: "Awaiting confirmation", time: "In progress", status: "current" },
    { title: "Resolution expected", time: "By 10:45 AM", status: "pending" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: -20 }}
      className="h-full flex flex-col p-6 bg-white"
    >
      <div className="mb-8 pt-4">
        <h2 className="text-lg font-semibold text-slate-800 mb-1">Payment Status</h2>
        <p className="text-sm text-slate-500">To: Swiggy Instamart</p>
        <p className="text-sm font-medium text-slate-900 mt-1">₹450.00</p>
      </div>

      <div className="flex-1">
        <div className="relative pl-4 space-y-8">
          <div className="absolute left-[22px] top-2 bottom-10 w-0.5 bg-slate-100 -z-10" />
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4 relative">
              <div className={`
                w-4 h-4 rounded-full border-2 flex-shrink-0 mt-1 z-10 bg-white
                ${step.status === 'completed' ? 'border-green-500 bg-green-50' : 
                  step.status === 'current' ? 'border-amber-400 bg-amber-50 animate-pulse' : 
                  'border-slate-200'}
              `}>
                {step.status === 'completed' && (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                  </div>
                )}
              </div>
              <div className={`${step.status === 'pending' ? 'opacity-40' : 'opacity-100'}`}>
                <h3 className="text-sm font-medium text-slate-800">{step.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{step.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4 mb-4">
        <button 
          onClick={onExplain}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-50 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-100 transition-colors"
        >
          <HelpCircle size={16} />
          What does this mean?
        </button>
        <button 
          onClick={onNext}
          className="w-full py-3 text-xs text-center text-slate-400"
        >
          Dev: Wait Longer
        </button>
      </div>
    </motion.div>
  );
}
