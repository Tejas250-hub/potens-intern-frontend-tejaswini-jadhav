/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Keyboard, X, HelpCircle } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface KeyboardShortcutsHelpProps {
  language: Language;
  darkMode: boolean;
}

export function KeyboardShortcutsHelp({
  language,
  darkMode,
}: KeyboardShortcutsHelpProps) {
  const [isOpen, setIsOpen] = useState(false);

  const t = translations[language];

  const keysList = [
    { key: 'J', action: t.shortcut_j },
    { key: 'K', action: t.shortcut_k },
    { key: 'A', action: t.shortcut_a },
    { key: 'H', action: t.shortcut_h },
    { key: 'U', action: t.shortcut_u },
    { key: 'L', action: t.shortcut_l },
    { key: 'B', action: t.shortcut_b },
    { key: 'T', action: t.shortcut_t },
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Floating assistance trigger */}
      {!isOpen ? (
        <button
          id="btn-keyboard-help-trigger"
          onClick={() => setIsOpen(true)}
          className={`p-2.5 rounded-full shadow-lg border flex items-center justify-center cursor-pointer transition-transform duration-150 hover:scale-105 ${
            darkMode 
              ? 'bg-slate-950 border-slate-800 text-indigo-400 hover:text-indigo-300' 
              : 'bg-white border-slate-200 text-slate-700 hover:text-slate-950'
          }`}
          title="Console Controls (Hotkeys)"
        >
          <Keyboard className="h-5 w-5" />
          <span className="hidden md:inline text-xs font-mono font-bold ml-1.5 uppercase tracking-wider">
            [ ? ] Key help
          </span>
        </button>
      ) : (
        <div 
          id="keyboard-shortcuts-console"
          className={`w-72 rounded-xl shadow-2xl border p-4 transition-all duration-200 ${
            darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
          }`}
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800 mb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400 flex items-center gap-1.5">
              <Keyboard className="h-3.5 w-3.5" />
              {t.shortcut_legend_title}
            </span>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-rose-400 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2">
            {keysList.map(({ key, action }) => (
              <div key={key} className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-sans">
                  {action}
                </span>
                <kbd className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] uppercase shadow-xs border ${
                  darkMode 
                    ? 'bg-slate-900 border-slate-800 text-indigo-400' 
                    : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}>
                  {key}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
