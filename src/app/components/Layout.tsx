import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen w-full bg-slate-100 flex items-center justify-center p-4">
      {/* Mobile Simulator Frame */}
      <div className="w-full max-w-[375px] h-[812px] bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-slate-900 relative">
        {/* Status Bar Area (Mock) */}
        <div className="h-11 w-full bg-slate-50 border-b border-slate-100 flex justify-between items-end px-6 pb-2 z-20 absolute top-0 left-0">
          <div className="text-xs font-semibold text-slate-900">9:41</div>
          <div className="flex gap-1.5 items-center">
            <div className="w-4 h-4 rounded-full bg-slate-200"></div>
            <div className="w-4 h-4 rounded-full bg-slate-200"></div>
            <div className="w-6 h-3 rounded-md bg-slate-800"></div>
          </div>
        </div>
        
        {/* Main Content Area - padded top for status bar */}
        <div className="h-full w-full pt-11 overflow-y-auto scrollbar-hide">
          {children}
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1/3 h-1.5 bg-slate-300 rounded-full z-20"></div>
      </div>
    </div>
  );
}
