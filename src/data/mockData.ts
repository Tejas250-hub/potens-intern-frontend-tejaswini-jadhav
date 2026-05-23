/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PriorityAction, Anomaly, Metric } from '../types';

export const initialPriorityActions: PriorityAction[] = [
  {
    id: "act-101",
    titleKey: "action_title_1",
    contextKey: "action_context_1",
    priority: "critical",
    timestamp: "06:12:44 UTC",
    status: "pending",
    category: "settlement"
  },
  {
    id: "act-102",
    titleKey: "action_title_2",
    contextKey: "action_context_2",
    priority: "high",
    timestamp: "05:43:08 UTC",
    status: "pending",
    category: "delivery"
  },
  {
    id: "act-103",
    titleKey: "action_title_3",
    contextKey: "action_context_3",
    priority: "high",
    timestamp: "05:50:12 UTC",
    status: "pending",
    category: "refund"
  },
  {
    id: "act-104",
    titleKey: "action_title_4",
    contextKey: "action_context_4",
    priority: "medium",
    timestamp: "04:18:22 UTC",
    status: "pending",
    category: "inventory"
  },
  {
    id: "act-105",
    titleKey: "action_title_5",
    contextKey: "action_context_5",
    priority: "low",
    timestamp: "02:05:00 UTC",
    status: "pending",
    category: "compliance"
  }
];

export const initialAnomalies: Anomaly[] = [
  {
    id: "anom-201",
    titleKey: "anomaly_title_1",
    explanationKey: "anomaly_explanation_1",
    severity: "critical",
    timestamp: "06:38:15 UTC",
    system: "PRD-DB-CLUSTER-3",
    value: "latency_ms > 650 (Normal: 120)",
    status: "active"
  },
  {
    id: "anom-202",
    titleKey: "anomaly_title_2",
    explanationKey: "anomaly_explanation_2",
    severity: "medium",
    timestamp: "06:31:02 UTC",
    system: "API-GATEWAY-V1",
    value: "ERR_504_RATE = 8.2%",
    status: "investigating"
  },
  {
    id: "anom-203",
    titleKey: "anomaly_title_3",
    explanationKey: "anomaly_explanation_3",
    severity: "low",
    timestamp: "06:15:40 UTC",
    system: "FLEET-TRACK-IND4",
    value: "TRK-412 detour distance > 83mi",
    status: "active"
  },
  {
    id: "anom-204",
    titleKey: "anomaly_title_4",
    explanationKey: "anomaly_explanation_4",
    severity: "medium",
    timestamp: "05:58:20 UTC",
    system: "AUTH-IAM-SECURE",
    value: "ATTEMPTS_EXCEEDED = 4,200",
    status: "investigating"
  },
  {
    id: "anom-205",
    titleKey: "anomaly_title_5",
    explanationKey: "anomaly_explanation_5",
    severity: "low",
    timestamp: "05:39:10 UTC",
    system: "HVAC-ZONE-D",
    value: "TEMP = 41.2C (Warning: 38C)",
    status: "resolved"
  }
];

export const initialMetrics: Metric[] = [
  {
    id: "met-total-processed",
    labelKey: "live_processed",
    value: 1284520, // Value base to slowly accumulate
    change: "+14.2% versus yesterday noon",
    trend: "up",
    format: "currency",
    tickDeltaMax: 250 // ticks up by $0 to $250 every step
  },
  {
    id: "met-delivery-scans",
    labelKey: "live_scans",
    value: 1424, // Count ticks up or down slightly
    change: "+3.8% fleet expansion factor",
    trend: "up",
    format: "count",
    tickDeltaMax: 4 // can go up or down slightly
  },
  {
    id: "met-open-escalations",
    labelKey: "live_escalations",
    value: 8,
    change: "-2 unresolved compared to 08:00 UTC",
    trend: "down",
    format: "count",
    tickDeltaMax: 0 // rarely change dynamically, but handled
  },
  {
    id: "met-support-queue",
    labelKey: "live_support",
    value: 41,
    change: "Average SLA wait time: 4.2 mins",
    trend: "stable",
    format: "count",
    tickDeltaMax: 1 // +/- shifts
  }
];
