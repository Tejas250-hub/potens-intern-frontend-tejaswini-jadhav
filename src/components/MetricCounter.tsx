/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Activity
} from 'lucide-react';
import { Metric, Language } from '../types';
import { translations } from '../translations';

interface MetricCounterProps {
  metrics: Metric[];
  language: Language;
  darkMode: boolean;
  lowBandwidth: boolean;
}

export function MetricCounter({
  metrics,
  language,
  darkMode,
  lowBandwidth,
}: MetricCounterProps) {
  const t = translations[language];

  /**
   * FORMATTER STRATEGY:
   * To prevent visual layout shift (CLS) during rapid ticks, all numbers in the grid utilize 'tabular-nums'.
   * For the Hindi-bilingual view, we specifically target 'en-IN' locale representation. This preserves 
   * Indian numbering system groupings (Lakhs/Crores) which is the operational expectation for local managers, 
   * while keeping readable Arabic digits that fit perfectly inside high-density flex designs.
   */
  const formatValue = (value: number, format: 'count' | 'currency' | 'percentage') => {
    if (format === 'currency') {
      return new Intl.NumberFormat(language === Language.HI ? 'en-IN' : 'en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
      }).format(value);
    }
    
    return new Intl.NumberFormat(language === Language.HI ? 'en-IN' : 'en-US').format(value);
  };

  const renderMiniSparkline = (metricId: string, isUp: boolean) => {
    const heights = metricId === 'met-total-processed' 
      ? [1.5, 2, 2.5, 3.5, 4, 3, 5] 
      : metricId === 'met-support-queue' 
        ? [4.5, 4, 3, 2.5, 1.5, 2, 1] 
        : metricId === 'met-open-escalations'
          ? [3.5, 4, 4.5, 5, 3.5, 3, 2]
          : [2, 2.5, 3.5, 3, 4, 4.5, 5];
          
    const barColor = metricId === 'met-open-escalations'
      ? 'bg-rose-500' 
      : isUp 
        ? 'bg-emerald-500/80 dark:bg-emerald-400' 
        : 'bg-indigo-500/80 dark:bg-indigo-500';

    return (
      <div className="flex items-end space-x-0.5 h-3.5 select-none" aria-hidden="true">
        {heights.map((h, i) => (
          <div 
            key={i} 
            style={{ height: `${h * 20}%` }} 
            className={`w-[3px] rounded-t-[1px] transition-all duration-300 ${barColor}`}
          />
        ))}
      </div>
    );
  };

  return (
    <section 
      id="live-metric-section" 
      className="w-full transition-colors duration-200"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          {!lowBandwidth && <Activity className="h-4 w-4 text-emerald-500 animate-pulse" />}
          <h2 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400">
            {t.metrics_title}
          </h2>
        </div>
        {!lowBandwidth && (
          <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded font-mono font-medium lowercase">
            {t.live_bandwidth_mode}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const isUp = metric.trend === 'up';
          const isDown = metric.trend === 'down';
          const isHighlight = metric.id === 'met-open-escalations';
          
          return (
            <div 
              key={metric.id}
              id={`metric-card-${metric.id}`}
              className={`p-4 rounded-xl transition-all ${
                lowBandwidth 
                  ? 'bg-transparent border border-slate-300 dark:border-slate-805' 
                  : isHighlight
                    ? 'bg-slate-950 dark:bg-slate-950 text-white border border-slate-900 dark:border-slate-800/80 shadow-md hover:scale-[1.01]'
                    : darkMode 
                      ? 'bg-slate-900/40 hover:bg-slate-900/70 border border-slate-800 hover:border-slate-700/80' 
                      : 'bg-white hover:shadow-xs border border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className={`text-[10px] font-mono font-bold uppercase tracking-wider mb-2 ${
                isHighlight ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'
              }`}>
                {t[metric.labelKey as keyof typeof t] || metric.labelKey}
              </div>
              
              <div className="flex items-baseline justify-between mt-1">
                <div className={`font-mono text-2xl font-bold tracking-tight tabular-nums ${
                  isHighlight ? 'text-white' : 'text-slate-900 dark:text-slate-100'
                }`}>
                  {formatValue(metric.value, metric.format)}
                </div>

                {!lowBandwidth && (
                  <div className={`flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                    isHighlight
                      ? 'bg-white/10 text-white'
                      : isUp 
                        ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400' 
                        : isDown 
                          ? 'text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-400' 
                          : 'text-slate-500 bg-slate-100 dark:bg-slate-800'
                  }`}>
                    <span className="mr-0.5">{isUp ? '↑' : isDown ? '↓' : '—'}</span>
                    <span>{metric.change}</span>
                  </div>
                )}
              </div>

              {!lowBandwidth && (
                <div className="mt-4 pt-2.5 border-t border-slate-100/85 dark:border-slate-800/50 flex items-center justify-between">
                  <span className={`text-[9px] font-mono tracking-wider uppercase ${
                    isHighlight ? 'text-slate-500' : 'text-slate-400 dark:text-slate-500'
                  }`}>
                    {isHighlight ? 'SYSTEM_FAIL_RATE' : 'VS PREVIOUS 24H'}
                  </span>
                  {renderMiniSparkline(metric.id, isUp)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
