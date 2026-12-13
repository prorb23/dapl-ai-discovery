import type {
  DaplDiscoveryLevers,
  DaplSummary,
  DaplTrack,
  SprintMilestonePoint,
} from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function roundTo(v: number, decimals: number): number {
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

export function evaluateDaplDiscovery(
  track: DaplTrack,
  levers: DaplDiscoveryLevers,
): DaplSummary {
  const data = clamp(levers.dataReadinessPct, 40, 98);
  const api = clamp(levers.apiConnectorCoveragePct, 50, 100);
  const weeks = clamp(levers.sprintVelocityWeeks, 2, 10);

  const readinessScorePct = roundTo(
    clamp(data * 0.55 + api * 0.35 + (levers.iso27001GuardEnabled ? 8 : 0), 45, 99.2),
    1,
  );

  const workflowAutomationPct = roundTo(
    clamp(
      track.baseAutomationPct +
        (readinessScorePct - 75) * 0.45 +
        (levers.managedDriftWatchEnabled ? 4.5 : 0),
      35,
      94,
    ),
    1,
  );

  const projectedRoiX = roundTo(
    clamp(
      track.baseRoiMultiplier +
        (workflowAutomationPct - 55) * 0.045 -
        (weeks - 3) * 0.12 +
        (levers.managedDriftWatchEnabled ? 0.35 : 0),
      1.2,
      6.4,
    ),
    2,
  );

  const paybackMonths = roundTo(clamp(12 / projectedRoiX + weeks * 0.25, 1.8, 14), 1);

  const labels = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'];
  const milestones: SprintMilestonePoint[] = labels.map((week, i) => {
    const p = (i + 1) / labels.length;
    return {
      week,
      automationPct: roundTo(clamp(22 + (workflowAutomationPct - 22) * p, 20, 96), 1),
      roiIndex: roundTo(1.0 + (projectedRoiX - 1.0) * p, 2),
    };
  });

  return {
    readinessScorePct,
    workflowAutomationPct,
    projectedRoiX,
    paybackMonths,
    milestones,
  };
}
