/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Language {
  EN = 'en',
  HI = 'hi'
}

export type Priority = 'critical' | 'high' | 'medium' | 'low';

export interface PriorityAction {
  id: string;
  titleKey: string;
  contextKey: string;
  priority: Priority;
  timestamp: string;
  status: 'pending' | 'approved' | 'held';
  category: 'settlement' | 'delivery' | 'refund' | 'inventory' | 'compliance';
}

export type Severity = 'critical' | 'medium' | 'low';

export interface Anomaly {
  id: string;
  titleKey: string;
  explanationKey: string;
  severity: Severity;
  timestamp: string;
  system: string;
  value: string;
  status: 'active' | 'investigating' | 'resolved';
}

export interface Metric {
  id: string;
  labelKey: string;
  value: number;
  change: string;
  trend: 'up' | 'down' | 'stable';
  format: 'count' | 'currency' | 'percentage';
  tickDeltaMax: number;
}
