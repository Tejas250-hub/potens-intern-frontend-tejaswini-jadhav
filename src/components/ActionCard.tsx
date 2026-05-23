/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Check, 
  Pause, 
  Clock, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { PriorityAction, Language } from '../types';
import { translations } from '../translations';

interface ActionCardProps {
  key?: string | number;
  action: PriorityAction;
  language: Language;
  isActive: boolean; // For keyboard navigation highlighting
  darkMode: boolean;
  lowBandwidth: boolean;
  onApprove: (id: string) => void;
  onHold: (id: string) => void;
}

export function ActionCard({
  action,
  language,
  isActive,
  darkMode,
  lowBandwidth,
  onApprove,
  onHold,
}: ActionCardProps) {
  const t = translations[language];

  // Map priority colors
  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'critical':
        return darkMode 
          ? 'bg-rose-950/40 text-rose-400 border-rose-900/40' 
          : 'bg-rose-50 text-rose-700 border-rose-200';
      case 'high':
        return darkMode 
          ? 'bg-amber-950/40 text-amber-400 border-amber-900/40' 
          : 'bg-amber-50 text-amber-700 border-amber-200';
      case 'medium':
        return darkMode 
          ? 'bg-slate-800 text-slate-300 border-slate-700' 
          : 'bg-slate-100 text-slate-700 border-slate-200';
      default:
        return darkMode 
          ? 'bg-slate-900 text-slate-400 border-slate-800' 
          : 'bg-slate-50 text-slate-500 border-slate-200';
    }
  };

  const priorityLabel = (priority: string) => {
    switch (priority) {
      case 'critical':
        return t.priority_critical;
      case 'high':
        return t.priority_high;
      case 'medium':
        return t.priority_medium;
      case 'low':
        return t.priority_low;
      default:
        return priority;
    }
  };

  // Render bilingual text keys safely
  const title = t[action.titleKey as keyof typeof t] || action.id;
  const context = t[action.contextKey as keyof typeof t] || "";

  return (
    <div
      id={`action-card-${action.id}`}
      className={`group relative border rounded-xl transition-all duration-150 ${
        isActive 
          ? darkMode 
            ? 'bg-slate-900 border-indigo-500 ring-1 ring-indigo-500/30 font-semibold shadow-xs' 
            : 'bg-indigo-50/25 border-indigo-500 ring-1 ring-indigo-500/15 shadow-sm font-semibold' 
          : darkMode 
            ? 'bg-slate-900/40 hover:bg-slate-900 border-slate-800 hover:border-slate-700' 
            : 'bg-white hover:bg-slate-50/50 border-slate-200 hover:border-slate-300 shadow-sm'
      } ${lowBandwidth ? 'p-2 shadow-none' : 'p-4'}`}
      style={{ contentVisibility: 'auto' }}
    >
      {/* Keyboard Selection Marker on left edge */}
      {isActive && !lowBandwidth && (
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-600 rounded-l-xl" />
      )}

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
        {/* Core Description Content Area */}
        <div className="space-y-1 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {/* Category Marker */}
            <span className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
              {action.category}
            </span>

            {/* Severity Priority Badge */}
            <span className={`px-2 py-0.5 text-[9px] font-semibold tracking-wider font-mono rounded border uppercase ${getPriorityStyle(action.priority)}`}>
              {priorityLabel(action.priority)}
            </span>

            {/* Timestamp */}
            <span className="flex items-center text-slate-400 text-[10px] font-mono whitespace-nowrap">
              <Clock className="h-3 w-3 mr-1" />
              {action.timestamp}
            </span>

            {/* Selected Indicator Tip */}
            {isActive && (
              <span className="ml-auto md:ml-0 inline-flex items-center text-[10px] font-mono bg-indigo-500/15 text-indigo-400 px-1 py-0.1 select-none font-bold">
                [ FOCUS ]
              </span>
            )}
          </div>

          <h3 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {title}
          </h3>

          <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-2xl">
            {context}
          </p>
        </div>

        {/* Operational Trigger Actions Section */}
        <div className="flex items-center justify-end gap-2 shrink-0 self-end md:self-center">
          {action.status === 'pending' ? (
            <>
              {/* Hold Action Trigger */}
              <button
                id={`btn-hold-${action.id}`}
                onClick={() => onHold(action.id)}
                className={`flex items-center space-x-1.5 text-xs font-medium px-2.5 py-1.5 rounded transition-all cursor-pointer border ${
                  darkMode 
                    ? 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white' 
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                <Pause className="h-3 w-3 text-slate-400" />
                <span>{t.btn_hold}</span>
                {isActive && !lowBandwidth && (
                  <kbd className="hidden lg:inline-block px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border border-slate-350 dark:border-slate-700 rounded text-[9px] font-mono font-bold ml-1.5 shadow-[0_1.5px_0px_rgba(0,0,0,0.12)]">
                    H
                  </kbd>
                )}
              </button>

              {/* Approve Action Trigger */}
              <button
                id={`btn-approve-${action.id}`}
                onClick={() => onApprove(action.id)}
                className={`flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded transition-all cursor-pointer ${
                  darkMode 
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500 border border-emerald-500/10' 
                    : 'bg-slate-900 text-white hover:bg-slate-800 border border-slate-950'
                }`}
              >
                <Check className="h-3 w-3 text-emerald-300" />
                <span>{t.btn_approve_general}</span>
                {isActive && !lowBandwidth && (
                  <kbd className="hidden lg:inline-block px-1.5 py-0.5 bg-white/10 dark:bg-emerald-700/50 text-white border border-white/20 dark:border-emerald-600 rounded text-[9px] font-mono font-bold ml-1.5 shadow-[0_1.5px_0px_rgba(0,0,0,0.12)]">
                    A
                  </kbd>
                )}
              </button>
            </>
          ) : (
            <div className={`flex items-center space-x-2 text-xs font-mono font-bold px-3 py-1 rounded border uppercase ${
              action.status === 'approved' 
                ? darkMode ? 'bg-emerald-950/30 text-emerald-400 border-emerald-900/30' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : darkMode ? 'bg-amber-950/30 text-amber-400 border-amber-900/30' : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}>
              <Check className="h-3 w-3" />
              <span>{action.status === 'approved' ? t.action_approved : t.action_held}</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
