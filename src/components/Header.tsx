/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Globe, 
  Bell, 
  User, 
  Sun, 
  Moon, 
  Zap, 
  ZapOff,
  Languages,
  CheckCircle2
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface HeaderProps {
  language: Language;
  onLanguageToggle: () => void;
  darkMode: boolean;
  onDarkModeToggle: () => void;
  lowBandwidth: boolean;
  onLowBandwidthToggle: () => void;
  notificationCount: number;
  onClearNotifications: () => void;
}

export function Header({
  language,
  onLanguageToggle,
  darkMode,
  onDarkModeToggle,
  lowBandwidth,
  onLowBandwidthToggle,
  notificationCount,
  onClearNotifications,
}: HeaderProps) {
  const [localTime, setLocalTime] = useState<string>('');
  const [utcTime, setUtcTime] = useState<string>('');
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);

  const t = translations[language];

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      
      // Local time formatting (HH:mm:ss)
      setLocalTime(now.toLocaleTimeString(language === Language.HI ? 'hi-IN' : 'en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }));

      // UTC time formatting
      const utcHours = String(now.getUTCHours()).padStart(2, '0');
      const utcMinutes = String(now.getUTCMinutes()).padStart(2, '0');
      const utcSeconds = String(now.getUTCSeconds()).padStart(2, '0');
      setUtcTime(`${utcHours}:${utcMinutes}:${utcSeconds}`);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, [language]);

  return (
    <header className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
      darkMode 
        ? 'bg-slate-900 border-slate-800 text-slate-100' 
        : 'bg-white border-slate-200 text-slate-800'
    } ${lowBandwidth ? 'py-1 shadow-none' : 'py-3 shadow-xs'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        
        {/* Title and App Brand */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-slate-950 dark:bg-slate-50 dark:text-slate-950 rounded-lg flex items-center justify-center shrink-0 shadow-xs border border-slate-850 dark:border-white/10">
              <div className="w-3.5 h-3.5 border-2 border-white dark:border-slate-950 rotate-45"></div>
            </div>
            <div>
              <h1 id="header-dashboard-title" className="text-lg font-semibold tracking-tight font-sans flex items-center">
                <span>{t.app_title}</span>
                <span className="text-slate-400 dark:text-slate-500 font-normal ml-2 text-xs md:text-sm hidden sm:inline">/ Global Logistics</span>
              </h1>
              {!lowBandwidth && (
                <div className="flex items-center space-x-1.5 mt-0.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500 m-0.5"></span>
                  </span>
                  <span className="text-[10px] font-mono font-medium uppercase text-emerald-500 tracking-wider">
                    {t.system_online}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Quick Toggles */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={onLanguageToggle}
              className={`p-2 rounded text-xs font-mono border ${
                darkMode ? 'border-slate-800 text-slate-300 hover:bg-slate-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              title="Toggle Language"
            >
              <Languages className="h-4 w-4" />
            </button>
            <button
              onClick={onDarkModeToggle}
              className={`p-2 rounded border ${
                darkMode ? 'border-slate-800 text-slate-300 hover:bg-slate-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Central Clock Engine Panel */}
        <div className="flex items-center space-x-4">
          {/* UTC Clock */}
          <div className={`flex items-center space-x-2.5 px-3 py-1.5 rounded-lg border ${
            darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50/50 border-slate-200'
          }`}>
            <Globe className="h-3.5 w-3.5 text-indigo-500/85" />
            <div className="text-left leading-none">
              <span className="block text-[9px] font-mono uppercase text-slate-400 tracking-wider">
                {t.utc_time}
              </span>
              <span className="font-mono text-xs font-semibold tracking-wide tabular-nums text-indigo-600 dark:text-indigo-400">
                {utcTime}
              </span>
            </div>
          </div>

          {/* Local Clock */}
          <div className={`flex items-center space-x-2.5 px-3 py-1.5 rounded-lg border ${
            darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50/50 border-slate-200'
          }`}>
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            <div className="text-left leading-none">
              <span className="block text-[9px] font-mono uppercase text-slate-400 tracking-wider">
                {t.local_time}
              </span>
              <span className="font-mono text-xs font-semibold tracking-wide tabular-nums">
                {localTime}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls & Utilities Panel */}
        <div className="flex items-center justify-between md:justify-end gap-3">
          
          <div className="flex items-center gap-1.5">
            {/* Low Bandwidth Toggle */}
            <button
              id="btn-low-bandwidth-toggle"
              onClick={onLowBandwidthToggle}
              className={`flex items-center space-x-1.5 px-2 py-1 rounded border text-xs font-medium transition-all ${
                lowBandwidth
                  ? 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                  : darkMode ? 'border-slate-800 text-slate-400 hover:text-slate-300' : 'border-slate-200 text-slate-600 hover:text-slate-800 hover:bg-slate-50'
              }`}
              title={t.low_bandwidth_sub}
            >
              {lowBandwidth ? <ZapOff className="h-3.5 w-3.5" /> : <Zap className="h-3.5 w-3.5 text-amber-500" />}
              <span className="hidden lg:inline">{t.low_bandwidth}</span>
            </button>

            {/* Dark Mode Toggle - Hidden on mobile if needed, but nice here */}
            <button
              id="btn-dark-mode-toggle"
              onClick={onDarkModeToggle}
              className={`hidden md:flex p-2 rounded border transition-colors ${
                darkMode 
                  ? 'border-slate-800 text-amber-400 hover:bg-slate-800' 
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
              title={darkMode ? t.light_mode : t.dark_mode}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Bilingual Translation Toggle */}
            <div className={`p-1 rounded-md flex items-center space-x-1 ${
              darkMode ? 'bg-slate-950 border border-slate-800' : 'bg-slate-100'
            }`}>
              <button
                onClick={() => language !== Language.EN && onLanguageToggle()}
                className={`px-3 py-1 text-xs font-semibold rounded cursor-pointer transition-all ${
                  language === Language.EN
                    ? darkMode
                      ? 'bg-slate-800 text-white shadow-xs'
                      : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => language !== Language.HI && onLanguageToggle()}
                className={`px-3 py-1 text-xs font-semibold rounded cursor-pointer transition-all ${
                  language === Language.HI
                    ? darkMode
                      ? 'bg-slate-800 text-white shadow-xs'
                      : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-3 border-l pl-3 border-slate-200 dark:border-slate-800">
            {/* Notification Bell */}
            <div className="relative">
              <button
                id="btn-notification-bell"
                onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
                className={`p-2 rounded-full relative transition-colors cursor-pointer ${
                  darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
                }`}
                aria-label={t.notifications}
              >
                <Bell className="h-4 w-4" />
                {notificationCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900"></span>
                )}
              </button>

              {showNotificationDropdown && (
                <div id="notification-dropdown" className={`absolute right-0 mt-2 w-80 rounded-lg border shadow-xl p-3 z-50 ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
                }`}>
                  <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-800 mb-2">
                    <span className="text-xs font-semibold tracking-wider uppercase font-mono text-slate-400">
                      {t.notifications}
                    </span>
                    {notificationCount > 0 && (
                      <button 
                        onClick={() => {
                          onClearNotifications();
                          setShowNotificationDropdown(false);
                        }}
                        className="text-[10px] text-indigo-400 hover:underline font-mono"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  {notificationCount > 0 ? (
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      <div className="p-2 text-xs rounded border border-rose-500/20 bg-rose-500/5">
                        <span className="font-semibold block font-mono text-[10px] text-rose-400 mb-0.5">ALARM • SECURE</span>
                        Refund spike is pending manual overview limit.
                      </div>
                      <div className="p-2 text-xs rounded border border-amber-500/20 bg-amber-500/5">
                        <span className="font-semibold block font-mono text-[10px] text-amber-400 mb-0.5">WARNING • FLEET</span>
                        Vessel TX-892 transit weight mismatch registered.
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-6 text-xs text-slate-400 font-mono">
                      No new operational alerts.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Operational Overseer Avatar Profile */}
            <div className="hidden lg:flex items-center space-x-3">
              <div className="relative">
                <div className="h-8 w-8 rounded-full bg-slate-900 dark:bg-slate-50 border border-slate-700 dark:border-slate-200 flex items-center justify-center font-mono text-xs font-bold text-white dark:text-slate-900 uppercase select-none transition-transform hover:scale-105">
                  TJ
                </div>
                <span className="absolute bottom-0 right-0 block h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold text-slate-800 dark:text-slate-200 leading-none">
                  T. Jadhav
                </span>
                <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest leading-none mt-1">
                  OVERSEER CP-5
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
