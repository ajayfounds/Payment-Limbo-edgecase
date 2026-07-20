import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Bot, User, Building2, CheckCircle2 } from 'lucide-react';

export function Screen8_SupportHandoff() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(2), 2500);
    return () => clearTimeout(timer1);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="h-full flex flex-col p-6 bg-slate-50"
    >
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-slate-900 mb-2">Connecting you to an expert</h1>
        <p className="text-sm text-slate-500">We're escalating your case for manual review.</p>
      </div>
      <div className="flex-1 space-y-8 relative pl-4">
        <div className="absolute left-[23px] top-4 bottom-20 w-0.5 bg-slate-200 -z-10" />
        <div className="flex gap-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${step > 1 ? 'bg-green-100 border-green-500 text-green-600' : 'bg-white border-blue-500 text-blue-600'}`}>
            {step > 1 ? <CheckCircle2 size={20} /> : <Bot size={20} />}
          </div>
          <div className={`${step === 1 ? 'opacity-100' : 'opacity-60'} transition-opacity pt-1`}>
            <h3 className="font-medium text-slate-900">Automated Review</h3>
            <p className="text-xs text-slate-500 mt-1">Checking transaction logs...</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${step === 2 ? 'bg-white border-blue-500 text-blue-600 animate-pulse' : step > 2 ? 'bg-green-100 border-green-500 text-green-600' : 'bg-slate-100 border-slate-200 text-slate-400'}`}>
            <User size={20} />
          </div>
          <div className={`${step === 2 ? 'opacity-100' : 'opacity-40'} transition-opacity pt-1`}>
            <h3 className="font-medium text-slate-900">Connecting to Support Agent</h3>
            <p className="text-xs text-slate-500 mt-1">{step === 2 ? 'Finding available agent...' : 'Usually takes < 2 mins'}</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${step === 3 ? 'bg-white border-blue-500 text-blue-600' : 'bg-slate-100 border-slate-200 text-slate-400'}`}>
            <Building2 size={20} />
          </div>
          <div className={`${step === 3 ? 'opacity-100' : 'opacity-40'} transition-opacity pt-1`}>
            <h3 className="font-medium text-slate-900">Bank Resolution</h3>
            <p className="text-xs text-slate-500 mt-1">We will contact the bank for you</p>
          </div>
        </div>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">JD</div>
          <div>
            <div className="text-xs font-semibold text-slate-900">Support Agent</div>
            <div className="text-xs text-slate-500">Usually replies in 1-2 minutes</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
