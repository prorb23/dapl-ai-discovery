import { CheckCircle2, Clock, ShieldCheck, TrendingUp } from 'lucide-react';
import type { DaplSummary } from '../engine/types';

interface DaplKpiStripProps {
  summary: DaplSummary;
}

export function DaplKpiStrip({ summary }: DaplKpiStripProps) {
  const cards = [
    {
      label: 'AI Readiness Score',
      value: `${summary.readinessScorePct.toFixed(1)}%`,
      sub: 'ISO 27001 + data quality',
      icon: ShieldCheck,
      accent: 'text-[#0070F3]',
    },
    {
      label: 'Workflow Automation',
      value: `${summary.workflowAutomationPct.toFixed(1)}%`,
      sub: 'ERP/CRM tasks automated',
      icon: CheckCircle2,
      accent: 'text-emerald-500',
    },
    {
      label: 'Projected ROI',
      value: `${summary.projectedRoiX.toFixed(2)}x`,
      sub: '12-month enterprise return',
      icon: TrendingUp,
      accent: 'text-emerald-500',
    },
    {
      label: 'Payback Period',
      value: `${summary.paybackMonths.toFixed(1)} mo`,
      sub: 'Discovery sprint to break-even',
      icon: Clock,
      accent: 'text-[#0070F3]',
    },
  ];

  return (
    <section aria-label="DAPL AI KPIs" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-4 transition-colors hover:border-[#CCCCCC] dark:hover:border-[#333333]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#666666] dark:text-[#888888]">
                {card.label}
              </span>
              <Icon className={`h-4 w-4 ${card.accent}`} />
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#171717] dark:text-[#EDEDED]">
              {card.value}
            </div>
            <div className="mt-1 text-xs text-[#666666] dark:text-[#888888]">
              {card.sub}
            </div>
          </div>
        );
      })}
    </section>
  );
}
