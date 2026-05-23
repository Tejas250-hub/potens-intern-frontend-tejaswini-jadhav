/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, 
  HelpCircle, 
  Filter, 
  RefreshCw,
  History,
  CornerDownLeft,
  XCircle
} from 'lucide-react';
import { PriorityAction, Language } from '../types';
import { translations } from '../translations';
import { ActionCard } from './ActionCard';

interface ActionPanelProps {
  actions: PriorityAction[];
  language: Language;
  activeKeyboardIndex: number; // Index focused via context shortcuts
  onKeyboardSelect: (index: number) => void;
  onApprove: (id: string) => void;
  onHold: (id: string) => void;
  onUndoLastAction: () => void;
  historyLog: string[];
  darkMode: boolean;
  lowBandwidth: boolean;
  onResetStream: () => void;
}

export function ActionPanel({
  actions,
  language,
  activeKeyboardIndex,
  onKeyboardSelect,
  onApprove,
  onHold,
  onUndoLastAction,
  historyLog,
  darkMode,
  lowBandwidth,
  onResetStream,
}: ActionPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'settlement' | 'delivery' | 'refund' | 'inventory' | 'compliance'>('all');
  const [statusFilter, setStatusFilter] = useState<'pending' | 'actioned' | 'all'>('pending');

  const t = translations[language];

  // Filter actions logic
  const filteredActions = actions.filter(action => {
    const titleText = (t[action.titleKey as keyof typeof t] || '').toLowerCase();
    const contextText = (t[action.contextKey as keyof typeof t] || '').toLowerCase();
    const matchesSearch = titleText.includes(searchQuery.toLowerCase()) || 
                          contextText.includes(searchQuery.toLowerCase()) ||
                          action.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || action.category === categoryFilter;
    
    const matchesStatus = 
      statusFilter === 'all' ||
      (statusFilter === 'pending' && action.status === 'pending') ||
      (statusFilter === 'actioned' && action.status !== 'pending');

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const pendingCount = actions.filter(a => a.status === 'pending').length;

  return (
    <div id="action-panel-container" className="space-y-4">
      {/* Title block with stats indicators */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 font-sans tracking-tight">
              {t.actions_title}
            </h2>
            <span id="pending-counter-badge" className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border border-indigo-500/15">
              {pendingCount} Pending
            </span>
          </div>
          {!lowBandwidth && (
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              {t.actions_sc}
            </p>
          )}
        </div>

        {/* Action streams helper resets */}
        {pendingCount === 0 && (
          <button
            onClick={onResetStream}
            className="text-xs flex items-center space-x-1.5 text-indigo-400 hover:text-indigo-300 transition-colors font-mono font-medium self-start sm:self-center"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Reset Operational Actions</span>
          </button>
        )}
      </div>

      {/* High Density Filter Console Toolbar */}
      <div className={`grid grid-cols-1 md:grid-cols-12 gap-3 p-3 rounded-lg ${
        darkMode ? 'bg-slate-900/40 border border-slate-800' : 'bg-slate-100/50 border border-slate-200'
      }`}>
        {/* Real-time query search bar */}
        <div className="relative md:col-span-5">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder={t.search_placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full text-xs font-sans pl-8 pr-3 py-2 rounded-md border focus:outline-hidden transition-all ${
              darkMode 
                ? 'bg-slate-900 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-indigo-500' 
                : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20'
            }`}
          />
        </div>

        {/* Category filtering tags drawer */}
        <div className="flex items-center gap-1 overflow-x-auto md:col-span-4 scrollbar-none py-0.5">
          <Filter className="h-3 w-3 text-slate-400 shrink-0 ml-1 hidden xl:inline" />
          {(['all', 'settlement', 'delivery', 'refund', 'compliance'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-md shrink-0 transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? darkMode ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white shadow-xs'
                  : darkMode ? 'bg-slate-900 text-slate-400 hover:bg-slate-800 /80' : 'bg-white border border-slate-200 hover:bg-slate-50 text-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Workflow state triage buttons */}
        <div className="flex items-center justify-end gap-1 md:col-span-3">
          {(['pending', 'actioned', 'all'] as const).map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded font-medium cursor-pointer transition-all ${
                statusFilter === status
                  ? darkMode ? 'bg-slate-800 text-indigo-400' : 'bg-indigo-50 border border-indigo-200 text-indigo-700'
                  : 'text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Main Action Streams Column */}
      <div id="action-cards-column" className="space-y-3">
        {filteredActions.length > 0 ? (
          filteredActions.map((action, index) => {
            const originalIndex = actions.findIndex(a => a.id === action.id);
            const isHighlight = originalIndex === activeKeyboardIndex;
            
            return (
              <ActionCard
                key={action.id}
                action={action}
                language={language}
                isActive={isHighlight}
                darkMode={darkMode}
                lowBandwidth={lowBandwidth}
                onApprove={onApprove}
                onHold={onHold}
              />
            );
          })
        ) : (
          <div className="text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-lg">
            <XCircle className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 font-sans max-w-sm mx-auto">
              {t.no_actions}
            </p>
          </div>
        )}
      </div>

      {/* Historic Workstation Audit Logs */}
      <div className={`mt-6 border rounded-md p-4 transition-all ${
        darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="flex items-center justify-between mb-3 pb-1.5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2">
            <History className="h-4 w-4 text-slate-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400">
              {t.history_title}
            </h3>
          </div>
          {historyLog.length > 0 && (
            <button
              onClick={onUndoLastAction}
              className="text-[10px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-1 rounded flex items-center space-x-1 hover:bg-indigo-500/25 transition-all cursor-pointer"
            >
              <CornerDownLeft className="h-3 w-3" />
              <span>{t.btn_undo}</span>
            </button>
          )}
        </div>

        {historyLog.length > 0 ? (
          <ul className="space-y-1.5">
            {historyLog.map((log, i) => (
              <li 
                key={i}
                className="text-xs font-mono py-1 border-b border-slate-100 dark:border-slate-900 last:border-0 text-slate-500 dark:text-slate-400 flex justify-between items-center"
              >
                <span>{log}</span>
                <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-400 px-1 py-0.2 select-none uppercase font-mono">
                  PROCESSED
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs font-mono text-slate-400 text-center py-4 italic">
            {t.history_empty}
          </p>
        )}
      </div>

    </div>
  );
}
