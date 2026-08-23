import React from 'react';
import { EcosystemLayerItem } from '../../types';

interface EcosystemDetailCardProps {
  layer: EcosystemLayerItem;
  tone: 'dark' | 'light';
}

const accentMap = {
  blue: {
    lightBadge: 'border-blue-200 bg-blue-50 text-blue-700',
    darkBadge: 'border-blue-400/35 bg-blue-500/15 text-blue-100',
  },
  sky: {
    lightBadge: 'border-sky-200 bg-sky-50 text-sky-700',
    darkBadge: 'border-sky-400/35 bg-sky-500/15 text-sky-100',
  },
  cyan: {
    lightBadge: 'border-cyan-200 bg-cyan-50 text-cyan-700',
    darkBadge: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-100',
  },
  indigo: {
    lightBadge: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    darkBadge: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-100',
  },
  navy: {
    lightBadge: 'border-blue-200 bg-blue-50 text-blue-700',
    darkBadge: 'border-blue-400/35 bg-blue-500/15 text-blue-100',
  },
} as const;

export const EcosystemDetailCard: React.FC<EcosystemDetailCardProps> = ({ layer, tone }) => {
  const isDark = tone === 'dark';
  const accent = accentMap[layer.accent];

  return (
    <article
      className={`w-full rounded-[28px] border px-7 py-6 transition-colors duration-300 sm:px-8 sm:py-7 ${
        isDark
          ? 'border-slate-900 bg-[#101b34] text-white shadow-[0_24px_54px_-28px_rgba(9,22,47,0.55)]'
          : 'border-[#d9e4f2] bg-white text-slate-900 shadow-[0_18px_40px_-30px_rgba(30,41,59,0.28)]'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className={`text-[30px] font-bold tracking-[-0.03em] ${isDark ? 'text-[#dff1ff]' : 'text-slate-900'}`}>
          {layer.name}
        </h3>
        <span
          className={`inline-flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-sm font-semibold ${
            isDark ? accent.darkBadge : accent.lightBadge
          }`}
        >
          {layer.step}
        </span>
      </div>

      <div className={`mt-4 h-px w-full ${isDark ? 'bg-white/12' : 'bg-slate-200'}`} />

      <p className={`mt-5 text-[16px] leading-8 ${isDark ? 'text-slate-100' : 'text-slate-700'}`}>
        {layer.description}
      </p>

      {layer.details && layer.details.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-3">
          {layer.details.map((detail) => (
            <span
              key={detail}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                isDark
                  ? 'border-white/12 bg-white/6 text-slate-100'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {detail}
            </span>
          ))}
        </div>
      )}
    </article>
  );
};
