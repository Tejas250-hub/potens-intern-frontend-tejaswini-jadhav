/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Header 
} from './components/Header';
import { 
  MetricCounter 
} from './components/MetricCounter';
import { 
  ActionPanel 
} from './components/ActionPanel';
import { 
  AnomalyPanel 
} from './components/AnomalyPanel';
import { 
  KeyboardShortcutsHelp 
} from './components/KeyboardShortcutsHelp';
import { 
  initialPriorityActions, 
  initialAnomalies, 
  initialMetrics 
} from './data/mockData';
import { Language, PriorityAction, Anomaly, Metric } from './types';
import { translations } from './translations';
import { 
  ShieldCheck, 
  Bell, 
  Terminal, 
  CheckCircle2, 
  Info,
  ServerOff
} from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [lowBandwidth, setLowBandwidth] = useState<boolean>(false);
  const [priorityActions, setPriorityActions] = useState<PriorityAction[]>(initialPriorityActions);
  const [anomalies, setAnomalies] = useState<Anomaly[]>(initialAnomalies);
  const [metrics, setMetrics] = useState<Metric[]>(initialMetrics);
  
  // History Undo stack
  const [historyLog, setHistoryLog] = useState<string[]>([]);
  const [actionHistoryStack, setActionHistoryStack] = useState<{ id: string, prevStatus: 'pending' | 'approved' | 'held', metricOffsetId?: string, metricOffsetValue?: number }[]>([]);
  
  // Keyboard Selection indexing for J/K approvals
  const [activeKeyboardIndex, setActiveKeyboardIndex] = useState<number>(0);
  const [notificationCount, setNotificationCount] = useState<number>(4);

  const t = translations[language];

  // Language toggling
  const toggleLanguage = useCallback(() => {
    setLanguage(prev => prev === Language.EN ? Language.HI : Language.EN);
  }, []);

  // System notification reset helper
  const clearNotifications = useCallback(() => {
    setNotificationCount(0);
  }, []);

  // Real-time ticking engine for live operational metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prevMetrics => 
        prevMetrics.map(met => {
          if (met.tickDeltaMax === 0) return met;
          
          let delta = 0;
          if (met.format === 'currency') {
            // Volume settled ticks consistently to simulate actual transaction volumes processed
            delta = Math.floor(Math.random() * met.tickDeltaMax);
          } else if (met.id === 'met-support-queue') {
            // Drift +/- 1
            delta = Math.floor(Math.random() * 3) - 1;
          } else if (met.id === 'met-delivery-scans') {
            // Drift +/- 2
            delta = Math.floor(Math.random() * 5) - 2;
          }

          const newValue = Math.max(0, met.value + delta);
          return {
            ...met,
            value: newValue,
            trend: delta > 0 ? 'up' : delta < 0 ? 'down' : met.trend
          };
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Sync active focus index when pending actions count shifts
  useEffect(() => {
    const pendingActions = priorityActions.filter(a => a.status === 'pending');
    if (pendingActions.length === 0) {
      setActiveKeyboardIndex(0);
    } else if (activeKeyboardIndex >= pendingActions.length) {
      setActiveKeyboardIndex(pendingActions.length - 1);
    }
  }, [priorityActions, activeKeyboardIndex]);

  // Handle Approvals
  const approveAction = useCallback((id: string) => {
    const actionItem = priorityActions.find(a => a.id === id);
    if (!actionItem || actionItem.status !== 'pending') return;

    // Mutate action item status
    setPriorityActions(prev => prev.map(a => a.id === id ? { ...a, status: 'approved' } : a));

    // Calculate dynamic linkage increments to metric counter for realistic reactivity
    let metricOffsetId: string | undefined;
    let metricOffsetValue: number | undefined;

    if (id === 'act-101') {
      // Adding settlement volume bonus
      metricOffsetId = 'met-total-processed';
      metricOffsetValue = 45210;
      setMetrics(prev => prev.map(m => m.id === 'met-total-processed' ? { ...m, value: m.value + 45210 } : m));
    } else if (id === 'act-104') {
      // Correcting physical mismatches decrements error scale
      metricOffsetId = 'met-delivery-scans';
      metricOffsetValue = 184;
      setMetrics(prev => prev.map(m => m.id === 'met-delivery-scans' ? { ...m, value: m.value + 184 } : m));
    }

    // Capture to Action Undo levels
    setActionHistoryStack(prev => [{ id, prevStatus: 'pending', metricOffsetId, metricOffsetValue }, ...prev]);

    // Prepend action stream logs
    const nowStr = new Date().toLocaleTimeString(language === Language.HI ? 'hi' : 'en-US', { hour12: false });
    const dynamicDesc = t[actionItem.titleKey as keyof typeof t] || actionItem.id;
    setHistoryLog(prev => [`${nowStr} UTC - Approved: "${dynamicDesc}"`, ...prev]);
  }, [priorityActions, language, t]);

  // Handle Holds
  const holdAction = useCallback((id: string) => {
    const actionItem = priorityActions.find(a => a.id === id);
    if (!actionItem || actionItem.status !== 'pending') return;

    // Mutate state status
    setPriorityActions(prev => prev.map(a => a.id === id ? { ...a, status: 'held' } : a));

    // Capture Undo status history
    setActionHistoryStack(prev => [{ id, prevStatus: 'pending' }, ...prev]);

    const nowStr = new Date().toLocaleTimeString(language === Language.HI ? 'hi' : 'en-US', { hour12: false });
    const dynamicDesc = t[actionItem.titleKey as keyof typeof t] || actionItem.id;
    setHistoryLog(prev => [`${nowStr} UTC - Placed Hold: "${dynamicDesc}"`, ...prev]);
  }, [priorityActions, language, t]);

  // Undo triggers to revert previous mutations
  const undoLastAction = useCallback(() => {
    if (actionHistoryStack.length === 0) return;

    const lastUnit = actionHistoryStack[0];
    const item = priorityActions.find(a => a.id === lastUnit.id);
    if (!item) return;

    // Restore Status
    setPriorityActions(prev => prev.map(a => a.id === lastUnit.id ? { ...a, status: lastUnit.prevStatus } : a));

    // Readjust Metrics offsets
    if (lastUnit.metricOffsetId && lastUnit.metricOffsetValue) {
      setMetrics(prev => prev.map(m => m.id === lastUnit.metricOffsetId ? { ...m, value: Math.max(0, m.value - lastUnit.metricOffsetValue!) } : m));
    }

    // Pop undo tracker and remove log
    setActionHistoryStack(prev => prev.slice(1));
    setHistoryLog(prev => prev.slice(1));
  }, [actionHistoryStack, priorityActions]);

  // Keyboards direct execution proxy
  const triggerActiveShortcutAction = useCallback((type: 'approve' | 'hold') => {
    const pendingActions = priorityActions.filter(a => a.status === 'pending');
    if (pendingActions.length === 0 || activeKeyboardIndex >= pendingActions.length) return;

    const focusedItem = pendingActions[activeKeyboardIndex];
    if (type === 'approve') {
      approveAction(focusedItem.id);
    } else {
      holdAction(focusedItem.id);
    }
  }, [priorityActions, activeKeyboardIndex, approveAction, holdAction]);

  // Resolve anomalies
  const resolveAnomaly = useCallback((id: string) => {
    setAnomalies(prev => prev.map(anom => anom.id === id ? { ...anom, status: 'resolved' } : anom));
    setMetrics(prev => prev.map(m => {
      // Resolving latency anomalies lowers queue or open escalations
      if (m.id === 'met-open-escalations') {
        return { ...m, value: Math.max(0, m.value - 1) };
      }
      return m;
    }));

    const nowStr = new Date().toLocaleTimeString(language === Language.HI ? 'hi' : 'en-US', { hour12: false });
    setHistoryLog(prev => [`${nowStr} UTC - Resolved Incident Anomaly ${id}`, ...prev]);
  }, [language]);

  // Resets entire streams to allow live demo continuous loops
  const resetOperationalStream = useCallback(() => {
    setPriorityActions(initialPriorityActions);
    setAnomalies(initialAnomalies);
    setMetrics(initialMetrics);
    setHistoryLog([]);
    setActionHistoryStack([]);
    setActiveKeyboardIndex(0);
    setNotificationCount(4);
  }, []);

  // Listen globally to all terminal keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ensure we ignore hotkey shortcuts if user coordinates input queries inside standard search elements
      if (
        document.activeElement?.tagName === 'INPUT' || 
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.getAttribute('contenteditable') === 'true'
      ) {
        return;
      }

      const key = e.key.toLowerCase();

      switch (key) {
        case 'j':
          e.preventDefault();
          setPriorityActions(prev => {
            const pending = prev.filter(a => a.status === 'pending');
            if (pending.length === 0) return prev;
            setActiveKeyboardIndex(old => (old + 1) % pending.length);
            return prev;
          });
          break;
        case 'k':
          e.preventDefault();
          setPriorityActions(prev => {
            const pending = prev.filter(a => a.status === 'pending');
            if (pending.length === 0) return prev;
            setActiveKeyboardIndex(old => (old - 1 + pending.length) % pending.length);
            return prev;
          });
          break;
        case 'a':
          e.preventDefault();
          triggerActiveShortcutAction('approve');
          break;
        case 'h':
          e.preventDefault();
          triggerActiveShortcutAction('hold');
          break;
        case 'u':
          e.preventDefault();
          undoLastAction();
          break;
        case 'l':
          e.preventDefault();
          toggleLanguage();
          break;
        case 'b':
          e.preventDefault();
          setLowBandwidth(prev => !prev);
          break;
        case 't':
          e.preventDefault();
          setDarkMode(prev => !prev);
          break;
        case '?':
          // Let the keyboard widget open trigger or focus its component
          const trigger = document.getElementById('btn-keyboard-help-trigger');
          if (trigger) trigger.click();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeKeyboardIndex, priorityActions, toggleLanguage, triggerActiveShortcutAction, undoLastAction]);

  return (
    <div id="operations-cockpit-app" className={`min-h-screen font-sans antialiased transition-colors duration-200 ${
      darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* 1. Sticky Nav Header */}
      <Header
        language={language}
        onLanguageToggle={toggleLanguage}
        darkMode={darkMode}
        onDarkModeToggle={() => setDarkMode(prev => !prev)}
        lowBandwidth={lowBandwidth}
        onLowBandwidthToggle={() => setLowBandwidth(prev => !prev)}
        notificationCount={notificationCount}
        onClearNotifications={clearNotifications}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Urgent Live Telemetry Header Banner */}
        {!lowBandwidth && notificationCount > 0 && (
          <div className="flex items-center justify-between p-3 rounded-lg border border-red-500/15 bg-red-500/5 animate-fade-in text-xs font-mono">
            <div className="flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              <span className="font-bold text-red-400">ALERT DISPATCH CONSOLE :</span>
              <span className="text-slate-400">
                {t.unread_alerts} ({notificationCount})
              </span>
            </div>
            <button 
              onClick={clearNotifications}
              className="hover:underline text-indigo-400 font-bold"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 2. Live Numbers Core Ticker Component */}
        <MetricCounter
          metrics={metrics}
          language={language}
          darkMode={darkMode}
          lowBandwidth={lowBandwidth}
        />

        {/* 3 & 4. Principal Operations Split Grid Layout */}
        <div id="operational-cockpit-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Area: Priority actionsNeeded queue stream */}
          <section id="actions-stream-segment" className="lg:col-span-8 space-y-4">
            <ActionPanel
              actions={priorityActions}
              language={language}
              activeKeyboardIndex={activeKeyboardIndex}
              onKeyboardSelect={setActiveKeyboardIndex}
              onApprove={approveAction}
              onHold={holdAction}
              onUndoLastAction={undoLastAction}
              historyLog={historyLog}
              darkMode={darkMode}
              lowBandwidth={lowBandwidth}
              onResetStream={resetOperationalStream}
            />
          </section>

          {/* Right Area: Automated machine Anomaly logs side panel */}
          <section id="anomalies-log-segment" className="lg:col-span-4">
            <AnomalyPanel
              anomalies={anomalies}
              language={language}
              onResolveAnomaly={resolveAnomaly}
              darkMode={darkMode}
              lowBandwidth={lowBandwidth}
            />
          </section>

        </div>

      </main>

      {/* Footer disclaimer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-[10px] font-mono text-slate-500 border-t border-slate-200 dark:border-slate-800/80 transition-colors mt-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 justify-center">
            <Terminal className="h-3.5 w-3.5" />
            <span>OPERATIONS COCKPIT • WORKSTATION LEVEL CP-5</span>
          </div>
          <div>
            <span>SYSTEM CONSOLE TIME CONTEXT: 2026-05-23 | CONFIDENTIAL SECURITY ENVELOPE</span>
          </div>
        </div>
      </footer>

      {/* 5. Console Shortcuts Interactive Legend */}
      <KeyboardShortcutsHelp
        language={language}
        darkMode={darkMode}
      />

    </div>
  );
}
