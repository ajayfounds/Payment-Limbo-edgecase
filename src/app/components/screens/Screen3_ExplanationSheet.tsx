import React from 'react';
import { motion, PanInfo } from 'motion/react';
import { X, AlertCircle, Clock, Shield } from 'lucide-react';

interface ScreenProps {
  onClose?: () => void;
}

export function Screen3_ExplanationSheet({ onClose }: ScreenProps) {
  // Dismiss the sheet when the user swipes down far enough or with enough velocity.
  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 120 || info.velocity.y > 500) {
      onClose?.();
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />

      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.6 }}
        onDragEnd={handleDragEnd}
        className="relative w-full bg-white rounded-t-3xl px-6 pt-6 pb-20 shadow-2xl max-h-[85%] overflow-y-auto touch-none"
      >
        {/* Grab handle — drag up/down to reveal or dismiss */}
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-6 cursor-grab active:cursor-grabbing" />

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-slate-900">Understanding your status</h2>
          <button onClick={onClose} className="p-2 bg-slate-100 rounded-full text-slate-500">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-6">
          <Section 
            icon={<AlertCircle className="text-amber-500" size={20} />}
            title="What happened?"
            text="The bank's server took a bit longer than usual to respond. This happens sometimes due to high traffic."
          />
          
          <Section 
            icon={<Clock className="text-blue-500" size={20} />}
            title="What usually happens?"
            text="99% of these payments are cleared within 2-3 minutes. If not, the bank automatically updates the status."
          />
          
          <Section 
            icon={<Shield className="text-green-500" size={20} />}
            title="What you should do"
            text="Just wait for a few minutes. Retrying right now might deduct money twice. We will notify you as soon as there is an update."
          />
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-8 py-3.5 bg-slate-900 text-white rounded-xl font-medium text-sm active:scale-95 transition-transform"
        >
          Got it
        </button>
      </motion.div>
    </div>
  );
}

function Section({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 mt-1">{icon}</div>
      <div>
        <h3 className="font-medium text-slate-900 mb-1">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}
