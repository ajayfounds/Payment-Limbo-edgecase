import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    // Full-viewport phone shell — no surrounding canvas or empty space.
    // The entire screen IS the phone, so it feels like a native app.
    <div className="fixed inset-0 h-full w-full bg-white overflow-hidden flex flex-col">
      {/* Status Bar Area (Mock) */}
      <div className="h-11 w-full shrink-0 bg-slate-50 border-b border-slate-100 flex justify-between items-end px-6 pb-2 z-20">
        <div className="text-xs font-semibold text-slate-900">9:41</div>
        <div className="flex gap-1.5 items-center">
          <div className="w-4 h-4 rounded-full bg-slate-200"></div>
          <div className="w-4 h-4 rounded-full bg-slate-200"></div>
          <div className="w-6 h-3 rounded-md bg-slate-800"></div>
        </div>
      </div>

      {/* Main Content Area - fills all remaining space */}
      <div className="relative flex-1 w-full overflow-hidden">
        {children}
      </div>
    </div>
  );
}
