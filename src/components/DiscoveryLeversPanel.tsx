import { RotateCcw, Sliders } from 'lucide-react';
import type { DaplDiscoveryLevers } from '../engine/types';

interface DiscoveryLeversPanelProps {
  levers: DaplDiscoveryLevers;
  onChange: (next: DaplDiscoveryLevers) => void;
  onReset: () => void;
}

export function DiscoveryLeversPanel({ levers, onChange, onReset }: DiscoveryLeversPanelProps) {
  return (
    <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
      <div className="flex items-center justify-between border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#0070F3]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            AI Discovery Sprint Levers
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-md border border-[#EAEAEA] dark:border-[#222222] px-2.5 py-1 text-xs font-medium text-[#666666] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED] transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mt-4 space-y-5">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="data-ready" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Enterprise Data Readiness
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.dataReadinessPct}%
            </span>
          </div>
          <input
            id="data-ready"
            type="range"
            min={40}
            max={98}
            step={1}
            value={levers.dataReadinessPct}
            onChange={(e) =>
              onChange({ ...levers, dataReadinessPct: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="api-cov" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              ERP/CRM API Connector Coverage
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.apiConnectorCoveragePct}%
            </span>
          </div>
          <input
            id="api-cov"
            type="range"
            min={50}
            max={100}
            step={1}
            value={levers.apiConnectorCoveragePct}
            onChange={(e) =>
              onChange({ ...levers, apiConnectorCoveragePct: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="sprint-wks" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Discovery Sprint Duration
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.sprintVelocityWeeks} weeks
            </span>
          </div>
          <input
            id="sprint-wks"
            type="range"
            min={2}
            max={10}
            step={1}
            value={levers.sprintVelocityWeeks}
            onChange={(e) =>
              onChange({ ...levers, sprintVelocityWeeks: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div className="space-y-3 border-t border-[#EAEAEA] dark:border-[#222222] pt-4">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                ISO 27001 Data Guardrail
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Enforces RBAC + encrypted vector boundaries
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.iso27001GuardEnabled}
              onChange={(e) =>
                onChange({ ...levers, iso27001GuardEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                Managed Drift &amp; SLA Watch
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Continuous evaluation &amp; retraining alerts
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.managedDriftWatchEnabled}
              onChange={(e) =>
                onChange({ ...levers, managedDriftWatchEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
