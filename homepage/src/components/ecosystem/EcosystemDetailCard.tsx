import React from 'react';
import { EcosystemLayerItem } from '../../types';

interface EcosystemDetailCardProps {
  layer: EcosystemLayerItem;
  onOpenConsole?: () => void;
  tone?: 'dark' | 'light';
  stepNumber?: string;
}

export const EcosystemDetailCard: React.FC<EcosystemDetailCardProps> = ({
  layer,
  tone = 'light',
  stepNumber,
}) => {
  const isDark = tone === 'dark';

  return (
    <div
      id={`ecosystem-detail-card-${layer.id}`}
      className={`w-full h-auto min-h-0 rounded-2xl p-6 sm:p-7 flex flex-col justify-start transition-colors duration-300 ${
        isDark
          ? 'bg-slate-900 text-white border border-slate-700/80 shadow-[0_16px_40px_-24px_rgba(15,23,42,0.65)]'
          : 'bg-white/95 text-slate-900 backdrop-blur-md border border-slate-200/90 shadow-sm'
      }`}
    >
      <div className={`pb-3 flex items-center justify-between gap-3 ${isDark ? 'border-b border-slate-700/70' : 'border-b border-slate-100/90'}`}>
        <h3 className={`text-xl sm:text-2xl font-bold tracking-tight ${isDark ? 'text-sky-200' : 'text-slate-900'}`}>
          {layer.name}
        </h3>
        {stepNumber && (
          <span
            className={`text-xs sm:text-sm font-mono px-3 py-1 rounded-full border font-semibold ${
              isDark
                ? 'bg-blue-600/20 text-blue-200 border-blue-400/30'
                : 'bg-blue-50 text-blue-700 border-blue-200'
            }`}
          >
            {stepNumber}
          </span>
        )}
      </div>

      {layer.description && (
        <div className={`mt-4 text-sm sm:text-base leading-relaxed font-normal ${isDark ? 'text-slate-100' : 'text-slate-700'}`}>
          {layer.description}
        </div>
      )}

      {layer.details?.modes && layer.details.modes.length > 0 && (
        <div className="mt-4 space-y-3">
          {layer.details.modes.map((mode, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border ${
                isDark
                  ? 'bg-slate-800/90 border-slate-700/80'
                  : 'bg-slate-50/90 border-slate-200/70'
              }`}
            >
              <div className={`text-xs font-bold flex items-center gap-1.5 ${isDark ? 'text-sky-300' : 'text-blue-700'}`}>
                <span>◆</span>
                <span>{mode.title}</span>
              </div>
              <div className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                {mode.desc}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

