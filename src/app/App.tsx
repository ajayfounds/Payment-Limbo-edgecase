import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Screen1_FailureEntry } from './components/screens/Screen1_FailureEntry';
import { Screen2_Timeline } from './components/screens/Screen2_Timeline';
import { Screen3_ExplanationSheet } from './components/screens/Screen3_ExplanationSheet';
import { Screen4_SmartWaiting } from './components/screens/Screen4_SmartWaiting';
import { Screen5_Escalation } from './components/screens/Screen5_Escalation';
import { Screen6_ResolutionCredited } from './components/screens/Screen6_ResolutionCredited';
import { Screen7_ResolutionReversed } from './components/screens/Screen7_ResolutionReversed';
import { Screen8_SupportHandoff } from './components/screens/Screen8_SupportHandoff';
import { Screen9_DuplicateWarning } from './components/screens/Screen9_DuplicateWarning';
import { Screen10_StatusNotification } from './components/screens/Screen10_StatusNotification';
import { Screen11_Learning } from './components/screens/Screen11_Learning';
import { AnimatePresence } from 'motion/react';
import { Menu } from 'lucide-react';

export type ScreenName = 
  | 'failure-entry'
  | 'timeline'
  | 'explanation'
  | 'smart-waiting'
  | 'escalation'
  | 'resolution-credited'
  | 'resolution-reversed'
  | 'support-handoff'
  | 'duplicate-warning'
  | 'status-notification'
  | 'learning';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('failure-entry');
  const [showMenu, setShowMenu] = useState(false);

  const screens: { id: ScreenName; label: string }[] = [
    { id: 'failure-entry', label: '1. Failure Entry' },
    { id: 'timeline', label: '2. Status Timeline' },
    { id: 'explanation', label: '3. Explanation Sheet (Overlay)' },
    { id: 'smart-waiting', label: '4. Smart Waiting' },
    { id: 'escalation', label: '5. Escalation Support' },
    { id: 'resolution-credited', label: '6. Resolution: Credited' },
    { id: 'resolution-reversed', label: '7. Resolution: Reversed' },
    { id: 'support-handoff', label: '8. Support Handoff' },
    { id: 'duplicate-warning', label: '9. Duplicate Warning' },
    { id: 'status-notification', label: '10. Status Notification' },
    { id: 'learning', label: '11. Learning / Reassurance' },
  ];

  // Determine the "background" screen when an overlay is active
  const getBaseScreen = (): ScreenName => {
    if (currentScreen === 'explanation') return 'timeline';
    // Status notification is technically an overlay but Screen10 implements its own full background mock
    return currentScreen;
  };

  const renderBaseScreen = (screen: ScreenName) => {
    switch (screen) {
      case 'failure-entry': return <Screen1_FailureEntry onNext={() => setCurrentScreen('timeline')} />;
      case 'timeline': return <Screen2_Timeline onExplain={() => setCurrentScreen('explanation')} onNext={() => setCurrentScreen('smart-waiting')} />;
      case 'smart-waiting': return <Screen4_SmartWaiting onNotify={() => setCurrentScreen('status-notification')} onEscalate={() => setCurrentScreen('escalation')} onRefund={() => setCurrentScreen('resolution-reversed')} />;
      case 'escalation': return <Screen5_Escalation onSupport={() => setCurrentScreen('support-handoff')} />;
      case 'resolution-credited': return <Screen6_ResolutionCredited onClose={() => setCurrentScreen('learning')} />;
      case 'resolution-reversed': return <Screen7_ResolutionReversed onRetry={() => setCurrentScreen('duplicate-warning')} />;
      case 'support-handoff': return <Screen8_SupportHandoff />;
      case 'duplicate-warning': return <Screen9_DuplicateWarning onContinue={() => setCurrentScreen('failure-entry')} onCancel={() => setCurrentScreen('timeline')} />;
      case 'status-notification': return <Screen10_StatusNotification onClick={() => setCurrentScreen('resolution-credited')} />;
      case 'learning': return <Screen11_Learning onHome={() => setCurrentScreen('failure-entry')} />;
      default: return <Screen1_FailureEntry />;
    }
  };

  const baseScreenId = getBaseScreen();

  return (
    <Layout>
      <div className="relative h-full w-full overflow-hidden bg-slate-50 font-sans text-slate-900">
        <AnimatePresence mode="wait">
          {/* pb-12 reserves space for the collapsed navigation bar (3rem tall)
              so screen content/buttons are never hidden behind it. */}
          <div key={baseScreenId} className="h-full w-full overflow-y-auto pb-12">
            {renderBaseScreen(baseScreenId)}
          </div>
        </AnimatePresence>

        {/* Overlays */}
        <AnimatePresence>
          {currentScreen === 'explanation' && (
            <Screen3_ExplanationSheet onClose={() => setCurrentScreen('timeline')} />
          )}
        </AnimatePresence>

        {/* Navigation Control Panel */}
        <div className={`absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200 transition-transform duration-300 z-[100] ${showMenu ? 'translate-y-0' : 'translate-y-[calc(100%-3rem)]'}`}>
          {/* Header bar acts as the collapsed peek (exactly 3rem tall) */}
          <div className="flex h-12 items-center justify-between px-4 cursor-pointer" onClick={() => setShowMenu(!showMenu)}>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Current: {screens.find(s => s.id === currentScreen)?.label}
            </span>
            <button className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600">
              <Menu size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-1 max-h-64 overflow-y-auto px-4 pb-4">
            {screens.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setCurrentScreen(s.id);
                  setShowMenu(false);
                }}
                className={`text-left px-3 py-2.5 rounded-lg text-sm transition-all ${
                  currentScreen === s.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
