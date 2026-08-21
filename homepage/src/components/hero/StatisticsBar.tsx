import React from 'react';
import { StatItem } from '../../types';
import { ShieldCheck, ArrowUpRight, Activity } from 'lucide-react';

interface StatisticsBarProps {
  stats: StatItem[];
  onOpenConsole?: () => void;
  onExploreCapabilities?: () => void;
}

export const StatisticsBar: React.FC<StatisticsBarProps> = ({
  stats,
  onOpenConsole,
  onExploreCapabilities,
}) => {
  return (
    <div
      id="hero-statistics-banner"
      className="w-full relative rounded-2xl bg-gradient-to-r from-[#0B365F] via-[#172033] to-[#123180] text-white p-6 md:p-8 shadow-[0_16px_40px_rgba(15,23,42,0.18)] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(rgba(251,152,79,0.14)_1px,transparent_1px)] [background-size:24px_24px] opacity-35 pointer-events-none" />
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#FB984F]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-[#FDE4D2]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
        {/* Left Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 flex-1">
          {stats.map((stat, idx) => (
            <div key={idx} className="relative group">
              {idx > 0 && (
                <div className="hidden sm:block absolute -left-4 top-2 bottom-2 w-px bg-white/12" />
              )}
              <div className="flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-mono">
                  {stat.value}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#FDE4D2] mt-1">
                {stat.label}
              </div>
              {stat.subtext && (
                <div className="text-[11px] text-white/60 mt-0.5 hidden md:block">
                  {stat.subtext}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right CTA Actions */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/12 shrink-0">
          <button
            id="hero-btn-management-console"
            onClick={onOpenConsole}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#172033] bg-[#FB984F] hover:bg-[#F88B3D] shadow-md shadow-[rgba(251,152,79,0.24)] active:scale-98 transition-all cursor-pointer"
          >
            <span>管理中心</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            id="hero-btn-explore-capabilities"
            onClick={onExploreCapabilities}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-[#FDE4D2] bg-white/8 hover:bg-[#FCF8F1]/12 border border-[#FFF0D6]/24 active:scale-98 transition-all cursor-pointer"
          >
            <span>了解平台能力</span>
          </button>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/12 flex flex-wrap items-center justify-between text-xs text-white/60 gap-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FB984F] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FB984F]"></span>
          </span>
          <span className="text-[#FDE4D2]">盈米 AI 网关实时可用率 99.99% · 金融等保三级安全认证</span>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-white/60">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FB984F]" />
            证监会持牌基金投顾
          </span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-[#FFF0D6]" />
            多节点专线低延迟
          </span>
        </div>
      </div>
    </div>
  );
};
