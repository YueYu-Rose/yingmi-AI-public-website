import React, { useState, useEffect, useRef } from 'react';
import { ecosystemLayersData } from '../../data/ecosystemData';
import { EcosystemLayerItem } from '../../types';

interface EcosystemVerticalTakeoverProps {
  scrollProgress: number; // 0.0 to 1.0 continuously
  activeModuleId: string;
  manualSelectedModule?: string | null;
}

const CARDS_ORDER = ['mcp', 'skills', 'lab', 'agents', 'xiaogu'];

// Measured default compact heights (px)
const DEFAULT_HEIGHTS: Record<string, number> = {
  mcp: 230,
  skills: 195,
  lab: 135,
  agents: 140,
  xiaogu: 145,
};

export const EcosystemVerticalTakeover: React.FC<EcosystemVerticalTakeoverProps> = ({
  scrollProgress,
  activeModuleId,
  manualSelectedModule,
}) => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [measuredHeights, setMeasuredHeights] = useState<number[]>([
    DEFAULT_HEIGHTS.mcp,
    DEFAULT_HEIGHTS.skills,
    DEFAULT_HEIGHTS.lab,
    DEFAULT_HEIGHTS.agents,
    DEFAULT_HEIGHTS.xiaogu,
  ]);

  // Measure card heights on mount and resize
  useEffect(() => {
    const updateHeights = () => {
      const newHeights = CARDS_ORDER.map((id, index) => {
        const el = cardRefs.current[index];
        if (el) {
          const h = el.offsetHeight;
          if (h > 40) return h;
        }
        return DEFAULT_HEIGHTS[id] || 160;
      });
      setMeasuredHeights(newHeights);
    };

    updateHeights();
    const rafId = requestAnimationFrame(updateHeights);
    window.addEventListener('resize', updateHeights);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateHeights);
    };
  }, []);

  // Total cards = 5, total transitions = 4
  const virtualIndex = Math.max(0, Math.min(4, scrollProgress * 4));

  // Starting Y position for incoming card from below (aligned with lower-left MCP/Skills foundation)
  const START_Y = 270;
  const GAP = 12;

  return (
    <div
      id="ecosystem-card-viewport"
      className="relative w-full h-[400px] overflow-hidden select-none"
    >
      {/* 
        NO tall dark background container!
        The viewport is 100% transparent.
        Only individual cards have backgrounds.
        At any given moment, exactly ONE card is Dark Active.
      */}
      {CARDS_ORDER.map((cardId, index) => {
        const cardData: EcosystemLayerItem =
          ecosystemLayersData[cardId] || ecosystemLayersData['mcp'];

        // If in manual click mode: show selected card directly as Dark Active
        if (manualSelectedModule) {
          const isSelected = manualSelectedModule === cardId;
          return (
            <div
              key={cardId}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              id={`takeover-card-${cardId}`}
              className={`absolute top-0 left-0 w-full h-auto p-4 sm:p-5 rounded-2xl transition-all duration-300 select-none ${
                isSelected
                  ? 'bg-slate-900 text-white border border-slate-700/80 shadow-xl opacity-100 translate-y-0 z-20 pointer-events-auto'
                  : 'bg-white text-slate-800 border border-slate-200/90 opacity-0 translate-y-8 z-0 pointer-events-none'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-slate-700/70 shrink-0">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-sky-300">
                  {cardData.name}
                </h3>
              </div>

              {/* Description */}
              {cardData.description && (
                <div className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-100">
                  {cardData.description}
                </div>
              )}

              {/* Modes */}
              {cardData.details?.modes && cardData.details.modes.length > 0 && (
                <div className="mt-3 space-y-2.5 pt-2 border-t border-slate-800">
                  {cardData.details.modes.map((mode, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <div className="font-semibold text-sky-300 text-xs sm:text-sm">
                        {mode.title}
                      </div>
                      <div className="text-slate-300 text-[11px] sm:text-xs leading-relaxed">
                        {mode.desc}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        }

        // =====================================================================
        // Scroll-driven Takeover Engine
        // =====================================================================
        const currBase = Math.min(3, Math.floor(virtualIndex));
        const p = virtualIndex - currBase; // [0.0, 1.0]

        let yPx = START_Y + 100;
        let isVisible = false;
        let isDark = false;

        if (virtualIndex >= 4 && index === 4) {
          // Reached final card (AI小顾)
          yPx = 0;
          isVisible = true;
          isDark = true;
        } else if (index < currBase) {
          // Card already exited upward
          const h = measuredHeights[index] || DEFAULT_HEIGHTS[cardId] || 160;
          yPx = -(h + 60);
          isVisible = false;
          isDark = false;
        } else if (index === currBase) {
          // Current top card
          const h = measuredHeights[index] || DEFAULT_HEIGHTS[cardId] || 160;
          const touchDistance = h + GAP;

          if (p < 0.5) {
            // Phase 1: Stationary at top, DARK ACTIVE
            yPx = 0;
            isDark = true;
          } else {
            // Phase 2: Contact made! Becomes LIGHT INACTIVE and is pushed upward
            const pushP = (p - 0.5) / 0.5; // 0.0 -> 1.0
            yPx = -pushP * touchDistance;
            isDark = false; // Transitions to light inactive!
          }
          isVisible = true;
        } else if (index === currBase + 1) {
          // Incoming card from below
          const prevH =
            measuredHeights[currBase] ||
            DEFAULT_HEIGHTS[CARDS_ORDER[currBase]] ||
            160;
          const touchY = prevH + GAP;

          if (p < 0.5) {
            // Phase 1: Rising from below, LIGHT INCOMING
            const riseP = p / 0.5; // 0.0 -> 1.0
            yPx = START_Y - riseP * (START_Y - touchY);
            isDark = false; // Light incoming!
          } else {
            // Phase 2: Contact made! Becomes DARK ACTIVE and settles into top position (0px)
            const takeoverP = (p - 0.5) / 0.5; // 0.0 -> 1.0
            yPx = (1 - takeoverP) * touchY;
            isDark = true; // Transitions to dark active!
          }
          isVisible = true;
        } else {
          // Later cards
          yPx = START_Y + 100;
          isVisible = false;
          isDark = false;
        }

        return (
          <div
            key={cardId}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            id={`takeover-card-${cardId}`}
            className={`absolute top-0 left-0 w-full h-auto p-4 sm:p-5 rounded-2xl select-none will-change-transform transition-[background-color,border-color,color,box-shadow] duration-200 ${
              isDark
                ? 'bg-slate-900 text-white border border-slate-700/80 shadow-xl'
                : 'bg-white text-slate-800 border border-slate-200/90 shadow-md'
            }`}
            style={{
              transform: `translate3d(0, ${yPx}px, 0)`,
              zIndex: isDark ? 20 : index + 10,
              visibility: isVisible ? 'visible' : 'hidden',
              pointerEvents:
                index === currBase || (index === currBase + 1 && p >= 0.5)
                  ? 'auto'
                  : 'none',
            }}
          >
            {/* Card Header */}
            <div
              className={`flex items-center justify-between gap-3 pb-2.5 border-b shrink-0 ${
                isDark ? 'border-slate-700/70' : 'border-slate-100'
              }`}
            >
              <h3
                className={`text-lg sm:text-xl font-bold tracking-tight ${
                  isDark ? 'text-sky-300' : 'text-slate-900'
                }`}
              >
                {cardData.name}
              </h3>
            </div>

            {/* Description */}
            {cardData.description && (
              <div
                className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                  isDark ? 'text-slate-100' : 'text-slate-600'
                }`}
              >
                {cardData.description}
              </div>
            )}

            {/* Modes (e.g. 盈米MCP & 盈米Skills) */}
            {cardData.details?.modes && cardData.details.modes.length > 0 && (
              <div
                className={`mt-3 space-y-2.5 pt-2 border-t ${
                  isDark ? 'border-slate-800' : 'border-slate-100'
                }`}
              >
                {cardData.details.modes.map((mode, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div
                      className={`font-semibold text-xs sm:text-sm ${
                        isDark ? 'text-sky-300' : 'text-slate-800'
                      }`}
                    >
                      {mode.title}
                    </div>
                    <div
                      className={`text-[11px] sm:text-xs leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {mode.desc}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
