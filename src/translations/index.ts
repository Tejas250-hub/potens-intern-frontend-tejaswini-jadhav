/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const translations = {
  en: {
    // Header
    app_title: "Operations Cockpit",
    system_status: "Operational Status",
    system_online: "Live Core",
    utc_time: "UTC Time",
    local_time: "Local Time",
    notifications: "Notifications",
    unread_alerts: "unread alert indicators active",
    toggle_hindi: "हिन्दी",
    toggle_english: "English",
    low_bandwidth: "Low Bandwidth",
    low_bandwidth_sub: "Removes visuals, maximizes grid density",
    dark_mode: "Dark Theme",
    light_mode: "Light Theme",
    search_placeholder: "Filter operational streams via [ / ] key...",

    // Statistics / Live Metrics
    metrics_title: "Real-Time Metric Engine",
    live_processed: "Total Settled Volume",
    live_scans: "Active Delivery Scans",
    live_escalations: "Open Severity-1 Escalations",
    live_support: "Support Inflow Queue",
    live_bandwidth_mode: "Status: Live Streams",

    // Actions Needed
    actions_title: "Top 5 Priority Actions",
    actions_sc: "Keyboard hotkeys active: [ J/K ] move • [ A ] approve • [ H ] hold",
    action_approved: "Approved",
    action_held: "Hold Registered",
    action_search: "Search Priority Stream...",
    btn_approve: "Approve Payment",
    btn_approve_general: "Approve",
    btn_hold: "Hold / Review",
    btn_undo: "Undo Action",
    priority_badge: "Priority:",
    no_actions: "Operational stream fully cleared. All core parameters within safe limits.",

    // Priorities
    priority_critical: "CRITICAL",
    priority_high: "HIGH",
    priority_medium: "MEDIUM",
    priority_low: "LOW",

    // Action Items Keys (Dynamic mapping fallback)
    action_title_1: "Vendor settlement validation pending",
    action_context_1: "Acme Logistics Q2 payment margin exceeds threshold by 12.4% ($45,210 pending)",
    action_title_2: "International transit discrepancy flagged",
    action_context_2: "Vessel TX-892 weight sensor mismatch: Manifest reports 4.2MT extra cargo loaded in port",
    action_title_3: "High refund frequency anomaly triggered",
    action_context_3: "Payment gateway PG-90 alert: 37 identical transactional refund requests within 180s in zone-4",
    action_title_4: "Inventory reconciliation mismatch detected",
    action_context_4: "Warehouse WH-C physical scan reports deviation of -184 high-value computing products",
    action_title_5: "Safety & compliance audit signing required",
    action_context_5: "National safety standards compliance report must be lodged before regional midnight limit",

    // Anomalies Stream
    anomalies_title: "Automated Anomalies System",
    anomalies_desc: "Real-time AI-powered audit log monitoring internal telemetry for statistical deviance.",
    severity_critical: "CRITICAL",
    severity_medium: "WARNING",
    severity_low: "INFO",
    status_active: "UNRESOLVED",
    status_investigating: "INSPECTING",
    status_resolved: "RESOLVED",

    anomaly_title_1: "Database read latency spike",
    anomaly_explanation_1: "Express Postgres pool average access duration exceeded standard upper threshold by 450ms.",
    anomaly_title_2: "Gateway timeout rate escalation",
    anomaly_explanation_2: "API route `/v1/checkout` returned 504 Gateway errors to 8.2% of checkout workflows.",
    anomaly_title_3: "Unusual shipping route variation",
    anomaly_explanation_3: "Truck TRK-412 bypassed major transit highway toll check point, adding 83 miles unapproved detour.",
    anomaly_title_4: "Auth credential rate-limiting alert",
    anomaly_explanation_4: "IP block 192.112.5.40 logged 4,200 failures attempting secure administration port login.",
    anomaly_title_5: "Cooling system thermal variance",
    anomaly_explanation_5: "Rack server compartment-12 telemetry thermal threshold touched 41°C. Fans forced 100% load.",

    // Activity Log / History
    history_title: "Operational Log Segment (Today)",
    history_empty: "No items actioned yet in this workstation session.",
    history_actioned: "Workstation verified transaction",

    // Shortcuts Legend Block
    shortcut_legend_title: "Console Control Console Keys",
    shortcut_j: "Next item",
    shortcut_k: "Previous item",
    shortcut_a: "Approve item",
    shortcut_h: "Register holding lock",
    shortcut_u: "Undo last dashboard action",
    shortcut_l: "Switch terminal interface language",
    shortcut_b: "Toggle low-bandwidth UI layout",
    shortcut_t: "Toggle color theme mode"
  },
  hi: {
    // Header
    app_title: "संचालन कॉकपिट",
    system_status: "परिचालन स्थिति",
    system_online: "लाइव कोर",
    utc_time: "यूटीसी समय",
    local_time: "स्थानीय समय",
    notifications: "सूचनाएं",
    unread_alerts: "अपठित चेतावनी संकेतक सक्रिय हैं",
    toggle_hindi: "हिन्दी",
    toggle_english: "English",
    low_bandwidth: "निम्न बैंडविड्थ",
    low_bandwidth_sub: "दृश्य हटाता है, ग्रिड घनत्व को बढ़ाता है",
    dark_mode: "डार्क थीम",
    light_mode: "लाइट थीम",
    search_placeholder: "[ / ] कुंजी द्वारा ऑपरेशन स्ट्रीम फ़िल्टर करें...",

    // Statistics / Live Metrics
    metrics_title: "वास्तविक समय मीट्रिक इंजन",
    live_processed: "कुल संसाधित मात्रा",
    live_scans: "सक्रिय वितरण स्कैन",
    live_escalations: "लंबित स्तर-1 मामले",
    live_support: "सक्रिय सहायता कतार",
    live_bandwidth_mode: "स्थिति: लाइव स्ट्रीम",

    // Actions Needed
    actions_title: "शीर्ष 5 प्राथमिकता वाले कार्य",
    actions_sc: "कीबोर्ड शॉर्टकट सक्रिय हैं: [ J/K ] चलाएं • [ A ] स्वीकृत • [ H ] रोकें",
    action_approved: "स्वीकृत",
    action_held: "रोक दर्ज है",
    action_search: "प्राथमिकता स्ट्रीम खोजें...",
    btn_approve: "भुगतान स्वीकृत करें",
    btn_approve_general: "स्वीकृत करें",
    btn_hold: "रोकें / समीक्षा",
    btn_undo: "पूर्ववत करें",
    priority_badge: "प्राथमिकता:",
    no_actions: "परिचालन बही पूरी तरह साफ है। सभी मानक सीमा के भीतर हैं।",

    // Priorities
    priority_critical: "अति महत्वपूर्ण",
    priority_high: "उच्च",
    priority_medium: "मध्यम",
    priority_low: "निम्न",

    // Action Items Keys (Hindi)
    action_title_1: "विक्रेता भुगतान सत्यापन लंबित",
    action_context_1: "एक्मे लॉजिस्टिक्स Q2 भुगतान मार्जिन सीमा से 12.4% अधिक है ($45,210 लंबित)",
    action_title_2: "अंतर्राष्ट्रीय पारगमन विसंगति का पता चला",
    action_context_2: "पोत TX-892 वजन सेंसर बेमेल: घोषणा पत्र बंदरगाह में 4.2MT अतिरिक्त कार्गो लोड होने की रिपोर्ट करता है",
    action_title_3: "असामान्य रिफंड फ्रीक्वेंसी ट्रिगर",
    action_context_3: "भुगतान गेटवे PG-90 चेतावनी: क्षेत्र-4 में 180 सेकंड के भीतर 37 समान लेनदेन वापसी का प्रयास",
    action_title_4: "भौतिक सूची समाधान बेमेल",
    action_context_4: "गोदाम WH-C भौतिक स्कैन उच्च मूल्य कंप्यूटिंग उत्पादों के -184 विचलन की रिपोर्ट करता है",
    action_title_5: "सुरक्षा एवं अनुपालन समीक्षा आवश्यक",
    action_context_5: "राष्ट्रीय सुरक्षा मानकों की अनुपालन रिपोर्ट मध्यरात्रि सीमा से पहले दर्ज की जानी चाहिए",

    // Anomalies Stream
    anomalies_title: "स्वचालित विसंगति प्रणाली",
    anomalies_desc: "सांख्यिकीय विचलन के लिए आंतरिक जाँच गतिविधियों की वास्तविक समय निगरानी प्रणाली।",
    severity_critical: "गंभीर",
    severity_medium: "चेतावनी",
    severity_low: "सूचना",
    status_active: "अनसुलझा",
    status_investigating: "जांच जारी",
    status_resolved: "सुलझा हुआ",

    anomaly_title_1: "डेटाबेस रीड लेटेंसी स्पाइक",
    anomaly_explanation_1: "एक्सप्रेस पोस्टग्रेज पूल की औसत पहुंच अवधि मानक ऊपरी सीमा से 450ms बढ़ गई है।",
    anomaly_title_2: "गेटवे टाइमआउट दर में वृद्धि",
    anomaly_explanation_2: "एपीआई मार्ग `/v1/checkout` ने 8.2% चेकआउट वर्कफ़्लो में 504 गेटवे त्रुटियां दीं।",
    anomaly_title_3: "असामान्य शिपिंग रूट विचलन",
    anomaly_explanation_3: "ट्रक TRK-412 ने प्रमुख पारगमन टोल प्लाजा को छोड़ दिया, जिससे 83 मील का अवांछित घूमना हुआ।",
    anomaly_title_4: "प्रमाणीकरण दर-सीमित चेतावनी",
    anomaly_explanation_4: "आईपी ​​ब्लॉक 192.112.5.40 ने सुरक्षित प्रशासन लॉगिन पर 4,200 से अधिक असफल प्रयास किए।",
    anomaly_title_5: "शीतलन प्रणाली तापमान विचलन",
    anomaly_explanation_5: "रैक सर्वर कम्पार्टमेंट-12 का तापमान 41 डिग्री सेल्सियस को छुआ। शीतलन पंखा 100% लोड पर चला।",

    // Activity Log / History
    history_title: "परिचालन लॉग खंड (आज)",
    history_empty: "इस वर्कस्टेशन सत्र में अभी तक कोई कार्रवाई दर्ज नहीं की गई है।",
    history_actioned: "वर्कस्टेशन ने लेनदेन की पुष्टि की",

    // Shortcuts Legend Block
    shortcut_legend_title: "कंट्रोल कीबोर्ड कुंजियां",
    shortcut_j: "अगला आइटम",
    shortcut_k: "पिछला आइटम",
    shortcut_a: "आइटम स्वीकृत करें",
    shortcut_h: "आइटम पर रोक लगाएं",
    shortcut_u: "पिछला रद्द करें",
    shortcut_l: "ऑपरेटिंग भाषा बदलें",
    shortcut_b: "निम्न बैंडविड्थ दृश्य चालू/बंद करें",
    shortcut_t: "रंग थीम चालू/बंद करें"
  }
};
