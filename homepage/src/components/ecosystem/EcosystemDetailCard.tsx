import React from 'react';
import { EcosystemLayerItem } from '../../types';

interface EcosystemDetailCardProps {
  layer: EcosystemLayerItem;
  onOpenConsole?: () => void;
}

export const EcosystemDetailCard: React.FC<EcosystemDetailCardProps> = ({
  layer,
}) => {
  return (
    <div
      id={`ecosystem-detail-card-${layer.id}`}
      className="w-full rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-sm p-6 sm:p-7 flex flex-col justify-start"
    >
      {/* Card Header: Title */}
      <div className="pb-3 border-b border-slate-100/90">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          {layer.name}
        </h3>
      </div>

      {/* Description / Content (Rendered when present) */}
      {layer.description && (
        <div className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
          {layer.description}
        </div>
      )}

      {/* Structured Modes (e.g. for 盈米Skills) */}
      {layer.details?.modes && layer.details.modes.length > 0 && (
        <div className="mt-4 space-y-3">
          {layer.details.modes.map((mode, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/70"
            >
              <div className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
                <span>◆</span>
                <span>{mode.title}</span>
              </div>
              <div className="text-xs sm:text-sm text-slate-700 mt-1.5 leading-relaxed">
                {mode.desc}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


