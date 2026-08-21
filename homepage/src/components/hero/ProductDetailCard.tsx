import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlobeMarker } from '../../types';
import { ArrowRight, Sparkles, CheckCircle2, Compass } from 'lucide-react';

interface ProductDetailCardProps {
  marker: GlobeMarker;
  allMarkers: GlobeMarker[];
  onSelectMarker: (id: 'mcp' | 'skills' | 'agents') => void;
  onExploreLayer?: (layerId: 'mcp' | 'skills' | 'agents') => void;
  onOpenConsole?: () => void;
}

export const ProductDetailCard: React.FC<ProductDetailCardProps> = ({
  marker,
  allMarkers,
  onSelectMarker,
  onExploreLayer,
  onOpenConsole,
}) => {
  return (
    <div
      id="hero-product-detail-panel"
      className="w-full bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs flex flex-col justify-between transition-all"
    >
      {/* Top Segmented Selector for smooth switching */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl border border-slate-200/70 mb-5">
        {allMarkers.map((m) => {
          const isSelected = m.id === marker.id;
          return (
            <button
              key={m.id}
              onClick={() => onSelectMarker(m.id)}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold tracking-tight transition-all cursor-pointer ${
                isSelected
                  ? 'bg-white text-blue-700 shadow-xs border border-sky-200/80'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              {m.name}
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={marker.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="space-y-5"
        >
          {/* 1. Title */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              {marker.name}
            </h3>
          </div>

          {/* 2. Introduction Paragraph */}
          <p className="text-sm sm:text-[14.5px] leading-relaxed text-slate-600 font-normal">
            {marker.description}
          </p>

          {/* 3. 盈米优势 */}
          {marker.advantages && marker.advantages.length > 0 && (
            <div className="space-y-2 pt-1">
              <div className="text-xs font-bold text-slate-900 tracking-wide flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span>盈米优势</span>
              </div>
              <ul className="space-y-1.5 pl-1">
                {marker.advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed font-normal">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 4. 适用场景 */}
          {marker.scenarios && marker.scenarios.length > 0 && (
            <div className="space-y-2 pt-1">
              <div className="text-xs font-bold text-slate-900 tracking-wide flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-500" />
                <span>适用场景</span>
              </div>
              <ul className="space-y-1.5 pl-1">
                {marker.scenarios.map((scen, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed font-normal">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                    <span>{scen}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 5. CTA Button */}
      <div className="mt-6 pt-5 border-t border-sky-100/90">
        <button
          id={`btn-cta-${marker.id}`}
          onClick={() => {
            if (onExploreLayer) {
              onExploreLayer(marker.id);
            } else if (onOpenConsole) {
              onOpenConsole();
            }
          }}
          className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-600/20 active:scale-98 transition-all cursor-pointer"
        >
          <span>{marker.ctaText || `了解${marker.name}`}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
