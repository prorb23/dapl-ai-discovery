export type DaplTrackId = 'erp-crm-ai-bridge' | 'commerce-agent-ops' | 'managed-mlops-sla';

export interface DaplDiscoveryLevers {
  dataReadinessPct: number; // 40 to 98
  apiConnectorCoveragePct: number; // 50 to 100
  sprintVelocityWeeks: number; // 2 to 10
  iso27001GuardEnabled: boolean;
  managedDriftWatchEnabled: boolean;
}

export interface DaplTrack {
  id: DaplTrackId;
  name: string;
  shortLabel: string;
  stackBadge: string;
  description: string;
  baseRoiMultiplier: number;
  baseAutomationPct: number;
  defaultLevers: DaplDiscoveryLevers;
}

export interface SprintMilestonePoint {
  week: string;
  automationPct: number;
  roiIndex: number;
}

export interface DaplSummary {
  readinessScorePct: number;
  workflowAutomationPct: number;
  projectedRoiX: number;
  paybackMonths: number;
  milestones: SprintMilestonePoint[];
}
