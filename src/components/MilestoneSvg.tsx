import { useState } from 'react';
import type { SprintMilestonePoint } from '../engine/types';

interface MilestoneSvgProps {
  milestones: SprintMilestonePoint[];
}

export function MilestoneSvg({ milestones }: MilestoneSvgProps) {
  const [activeIdx, setActiveIdx] = useState(milestones.length - 1);

  const width = 620;
  const height = 220;
  const padLeft = 42;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 34;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (i: number) => padLeft + (i / Math.max(1, milestones.length - 1)) * plotW;
  const getY = (pct: number) =>
    padTop + ((100 - Math.min(100, Math.max(20, pct))) / 80) * plotH;

  const points = milestones.map((m, i) => `${getX(i)},${getY(m.automationPct)}`).join(' ');
  const area = `M ${getX(0)},${padTop + plotH} ${milestones
    .map((m, i) => `L ${getX(i)},${getY(m.automationPct)}`)
    .join(' ')} L ${getX(milestones.length - 1)},${padTop + plotH} Z`;

  const selected = milestones[Math.min(activeIdx, milestones.length - 1)];

  return (
    <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            6-Week Integration Rollout &amp; ROI Curve
          </h2>
          <p className="text-xs text-[#666666] dark:text-[#888888]">
            Workflow automation ramp and cumulative ROI index across sprint weeks
          </p>
        </div>

        {selected && (
          <div className="flex items-center gap-3 rounded-md border border-[#EAEAEA] dark:border-[#222222] bg-[#FAFAFA] dark:bg-[#111111] px-3 py-1.5 font-mono text-xs tabular-nums">
            <span className="text-[#666666] dark:text-[#888888]">{selected.week}</span>
            <span className="font-semibold text-[#0070F3]">
              Auto {selected.automationPct.toFixed(1)}%
            </span>
            <span className="text-emerald-500">ROI {selected.roiIndex.toFixed(2)}x</span>
          </div>
        )}
      </div>

      <div className="mt-4 w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full select-none">
          <defs>
            <linearGradient id="dapl-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0070F3" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0070F3" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[20, 45, 70, 95].map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  className="text-[#EAEAEA] dark:text-[#222222]"
                  strokeDasharray="3 3"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#888888] font-mono text-[10px] tabular-nums"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          <path d={area} fill="url(#dapl-area)" />
          <polyline
            fill="none"
            stroke="#0070F3"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />

          {milestones.map((m, idx) => {
            const cx = getX(idx);
            const cy = getY(m.automationPct);
            const active = idx === activeIdx;
            return (
              <g
                key={m.week}
                className="cursor-pointer"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={active ? 6 : 4}
                  className={
                    active
                      ? 'fill-[#0070F3] stroke-[#FFFFFF] dark:stroke-[#000000]'
                      : 'fill-[#FFFFFF] dark:fill-[#0A0A0A] stroke-[#0070F3]'
                  }
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y={height - 10}
                  textAnchor="middle"
                  className="fill-[#888888] font-mono text-[10px]"
                >
                  {m.week}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
