/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  Info, 
  Search,
  CheckCircle2,
  ExternalLink,
  Cpu
} from 'lucide-react';
import { Anomaly, Language } from '../types';
import { translations } from '../translations';

interface AnomalyPanelProps {
  anomalies: Anomaly[];
  language: Language;
  onResolveAnomaly: (id: string) => void;
  darkMode: boolean;
  lowBandwidth: boolean;
}

export function AnomalyPanel({
  anomalies,
  language,
  onResolveAnomaly,
  darkMode,
  lowBandwidth,
}: AnomalyPanelProps) {
  const [severityFilter, setSeverityFilter] = useState<'all' | 'critical' | 'medium' | 'low'>('all');
  const [selectedAnomalyId, setSelectedAnomalyId] = useState<string | null>(null);

  const t = translations[language];

  // Map severities to colors & icons
  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          bg: !lowBandwidth ? 'bg-rose-500/10' : '',
          border: 'border-rose-500/30',
          text: 'text-rose-500 dark:text-rose-400',
          indicator: 'bg-rose-500',
          icon: <ShieldAlert className="h-4 w-4 shrink-0 text-rose-500" />
        };
      case 'medium':
        return {
          bg: !lowBandwidth ? 'bg-amber-500/10' : '',
          border: 'border-amber-500/30',
          text: 'text-amber-500 dark:text-amber-400',
          indicator: 'bg-amber-500',
          icon: <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
        };
      default:
        return {
          bg: !lowBandwidth ? 'bg-indigo-500/10' : '',
          border: 'border-slate-300 dark:border-slate-800',
          text: 'text-slate-500 dark:text-slate-400',
          indicator: 'bg-indigo-500',
          icon: <Info className="h-4 w-4 shrink-0 text-indigo-400" />
        };
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return t.status_active;
      case 'investigating':
        return t.status_investigating;
      case 'resolved':
        return t.status_resolved;
      default:
        return status;
    }
  };

  const filteredAnomalies = anomalies.filter(anom => {
    return severityFilter === 'all' || anom.severity === severityFilter;
  });

  return (
    <aside 
      id="anomaly-sidepanel" 
      className={`border rounded-xl p-5 h-full flex flex-col transition-colors duration-200 ${
        darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      {/* Header telemetry metrics title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800 mb-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 font-sans tracking-tight">
            {t.anomalies_title}
          </h2>
          <p className="text-[10px] text-slate-500 mt-1 max-w-xs leading-normal">
            {t.anomalies_desc}
          </p>
        </div>
      </div>

      {/* Speed dial quick filter tabs */}
      <div className="flex items-center gap-1 mb-3">
        {(['all', 'critical', 'medium', 'low'] as const).map(sev => (
          <button
            key={sev}
            onClick={() => setSeverityFilter(sev)}
            className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-1.5 rounded shrink-0 transition-colors cursor-pointer ${
              severityFilter === sev
                ? darkMode ? 'bg-slate-800 text-slate-100' : 'bg-slate-950 text-slate-100'
                : darkMode ? 'bg-slate-900 text-slate-400 hover:bg-slate-800' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* Incident Stream Body */}
      <div className="space-y-3 overflow-y-auto pr-1 flex-1 max-h-[500px] lg:max-h-none">
        {filteredAnomalies.map((anom) => {
          const styles = getSeverityStyle(anom.severity);
          const isSelected = selectedAnomalyId === anom.id;
          const isResolved = anom.status === 'resolved';

          const title = t[anom.titleKey as keyof typeof t] || anom.id;
          const explanation = t[anom.explanationKey as keyof typeof t] || "";

          return (
            <div
              key={anom.id}
              id={`anomaly-card-${anom.id}`}
              className={`border rounded-md transition-all duration-150 relative ${styles.border} ${
                isResolved ? 'opacity-50' : ''
              } ${
                isSelected 
                  ? darkMode ? 'bg-slate-900 ring-1 ring-indigo-500/20' : 'bg-slate-100 shadow-xs' 
                  : darkMode ? 'bg-slate-950/80 hover:bg-slate-900/50' : 'bg-white hover:bg-slate-50'
              } ${lowBandwidth ? 'p-2' : 'p-3'}`}
            >
              {/* Inner layouts */}
              <div className="flex items-start gap-2.5">
                {/* Visual Pulsing Indicator Block */}
                {!lowBandwidth && !isResolved ? (
                  <div className="relative mt-1">
                    <span className="absolute inline-flex h-3 w-3 rounded-full opacity-75 animate-ping bg-rose-500" style={{ animationDuration: '2.5s' }} />
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${styles.indicator}`} />
                  </div>
                ) : (
                  styles.icon
                )}

                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    {/* Severity Tag */}
                    <span className={`text-[9px] font-mono font-extrabold uppercase ${styles.text}`}>
                      {anom.severity} • {anom.timestamp}
                    </span>

                    {/* Status Badge */}
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-semibold border border-slate-200/50 dark:border-slate-800/50">
                      {getStatusLabel(anom.status)}
                    </span>
                  </div>

                  {/* Title & Explainer */}
                  <h4 
                    onClick={() => setSelectedAnomalyId(isSelected ? null : anom.id)}
                    className="text-xs font-bold text-slate-900 dark:text-slate-100 hover:underline cursor-pointer flex items-center gap-1 leading-tight"
                  >
                    <span>{title}</span>
                  </h4>
                  
                  <p className="text-[11px] text-slate-500 leading-normal font-sans">
                    {explanation}
                  </p>

                  {/* Metric variance and actions */}
                  <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-slate-400">
                    <span className="flex items-center">
                      <Cpu className="h-3 w-3 mr-1" />
                      {anom.system}
                    </span>
                    <span className="text-indigo-400 uppercase font-semibold">
                      {anom.value}
                    </span>
                  </div>

                  {/* Expanded system parameters drawer */}
                  {isSelected && (
                    <div className="mt-2.5 pt-2 border-t border-dashed border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                        <div>
                          <span className="text-slate-400 block">DANGER_VALUE:</span>
                          <span className="text-red-400 font-bold">{anom.value}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">AFFECTED_HOSTS:</span>
                          <span className="text-slate-200">{anom.system}.prd.local</span>
                        </div>
                      </div>

                      <div className="flex gap-1.5 justify-end">
                        {!isResolved && (
                          <button
                            onClick={() => {
                              onResolveAnomaly(anom.id);
                              setSelectedAnomalyId(null);
                            }}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-[9px] px-2 py-1 rounded flex items-center space-x-1 cursor-pointer"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            <span>Resolve Incident</span>
                          </button>
                        )}
                        <span className="text-slate-400 py-1 font-mono text-[9px] flex items-center">
                          Audit Ref: {anom.id}
                        </span>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
