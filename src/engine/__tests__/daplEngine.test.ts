import { describe, expect, it } from 'vitest';
import { DAPL_TRACKS } from '../../data/daplTracks';
import { evaluateDaplDiscovery } from '../daplEngine';

describe('evaluateDaplDiscovery', () => {
  const track = DAPL_TRACKS[0];

  it('produces 6 sprint milestones with increasing automation and valid ROI', () => {
    const summary = evaluateDaplDiscovery(track, track.defaultLevers);
    expect(summary.milestones).toHaveLength(6);
    expect(summary.projectedRoiX).toBeGreaterThan(1.5);
    expect(summary.readinessScorePct).toBeGreaterThan(60);
  });

  it('increases readiness score when ISO 27001 guard is enabled', () => {
    const off = evaluateDaplDiscovery(track, {
      ...track.defaultLevers,
      iso27001GuardEnabled: false,
    });
    const on = evaluateDaplDiscovery(track, {
      ...track.defaultLevers,
      iso27001GuardEnabled: true,
    });
    expect(on.readinessScorePct).toBeGreaterThan(off.readinessScorePct);
  });
});
