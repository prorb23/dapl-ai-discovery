import type { DaplTrack } from '../engine/types';

export const DAPL_TRACKS: DaplTrack[] = [
  {
    id: 'erp-crm-ai-bridge',
    name: 'Legacy ERP / CRM AI Integration Bridge',
    shortLabel: 'ERP & CRM AI',
    stackBadge: 'CMMI L3 · ISO 27001 · REST · RAG',
    description:
      'Connects AI copilots and predictive scoring into legacy ERP, CRM, and HRMS databases without downtime.',
    baseRoiMultiplier: 2.8,
    baseAutomationPct: 54,
    defaultLevers: {
      dataReadinessPct: 78,
      apiConnectorCoveragePct: 86,
      sprintVelocityWeeks: 4,
      iso27001GuardEnabled: true,
      managedDriftWatchEnabled: true,
    },
  },
  {
    id: 'commerce-agent-ops',
    name: 'Shopify / Magento AI Catalog & Support Agent',
    shortLabel: 'Commerce AI',
    stackBadge: 'Shopify · Magento · WooCommerce · LLM',
    description:
      'Automates multi-storefront order lookup, smart merchandising, and returns triage.',
    baseRoiMultiplier: 3.2,
    baseAutomationPct: 61,
    defaultLevers: {
      dataReadinessPct: 82,
      apiConnectorCoveragePct: 90,
      sprintVelocityWeeks: 3,
      iso27001GuardEnabled: true,
      managedDriftWatchEnabled: false,
    },
  },
  {
    id: 'managed-mlops-sla',
    name: 'AI Managed Services & Production Drift SLA',
    shortLabel: 'Managed MLOps',
    stackBadge: 'Prometheus · MLOps · Continuous Eval',
    description:
      'Monitors live model drift, latency budgets, and automated retraining triggers for enterprise SLAs.',
    baseRoiMultiplier: 2.5,
    baseAutomationPct: 68,
    defaultLevers: {
      dataReadinessPct: 85,
      apiConnectorCoveragePct: 84,
      sprintVelocityWeeks: 4,
      iso27001GuardEnabled: true,
      managedDriftWatchEnabled: true,
    },
  },
];
