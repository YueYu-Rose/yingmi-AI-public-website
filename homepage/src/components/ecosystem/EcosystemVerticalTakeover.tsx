import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ecosystemLayersData, ecosystemOrder } from '../../data/ecosystemData';
import { EcosystemDetailCard } from './EcosystemDetailCard';

interface EcosystemVerticalTakeoverProps {
  activeModuleId: string;
  scrollProgress: number;
  isManualSelection: boolean;
}

interface CardStage {
  id: string;
  tone: 'dark' | 'light';
  y: number;
}

const directRenderLayers = new Set(['lab', 'agents', 'xiaogu']);

export const EcosystemVerticalTakeover: React.FC<EcosystemVerticalTakeoverProps> = ({
  activeModuleId,
  scrollProgress,
  isManualSelection,
}) => {
  const currentMeasureRef = useRef<HTMLDivElement | null>(null);
  const nextMeasureRef = useRef<HTMLDivElement | null>(null);
  const [currentHeight, setCurrentHeight] = useState(260);
  const [nextHeight, setNextHeight] = useState(260);

  useEffect(() => {
    const currentNode = currentMeasureRef.current;
    const nextNode = nextMeasureRef.current;

    if (!currentNode || !nextNode || typeof ResizeObserver === 'undefined') {
      return;
    }

    const measure = () => {
      setCurrentHeight(currentNode.getBoundingClientRect().height);
      setNextHeight(nextNode.getBoundingClientRect().height);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(currentNode);
    observer.observe(nextNode);

    return () => observer.disconnect();
  }, [activeModuleId, scrollProgress, isManualSelection]);

  const state = useMemo(() => {
    const gap = 18;
    const tailSpace = 26;

    if (isManualSelection) {
      return {
        cards: [
          {
            id: activeModuleId,
            tone: 'dark' as const,
            y: 0,
          },
        ],
        viewportHeight: currentHeight + tailSpace,
        currentId: activeModuleId,
        incomingId: activeModuleId,
      };
    }

    const introHold = 0.08;
    const outroHold = 0.08;
    const transitionBand = 1 - introHold - outroHold;
    const transitionCount = ecosystemOrder.length - 1;
    const segmentSize = transitionBand / transitionCount;
    const normalized = Math.max(0, Math.min(1, scrollProgress));

    if (normalized <= introHold) {
      return {
        cards: [
          {
            id: ecosystemOrder[0],
            tone: 'dark' as const,
            y: 0,
          },
        ],
        viewportHeight: currentHeight + tailSpace,
        currentId: ecosystemOrder[0],
        incomingId: ecosystemOrder[1],
      };
    }

    if (normalized >= 1 - outroHold) {
      return {
        cards: [
          {
            id: ecosystemOrder[ecosystemOrder.length - 1],
            tone: 'dark' as const,
            y: 0,
          },
        ],
        viewportHeight: currentHeight + tailSpace,
        currentId: ecosystemOrder[ecosystemOrder.length - 1],
        incomingId: ecosystemOrder[ecosystemOrder.length - 1],
      };
    }

    const transitionProgress = normalized - introHold;
    const stageIndex = Math.min(
      transitionCount - 1,
      Math.floor(transitionProgress / segmentSize),
    );
    const localStart = stageIndex * segmentSize;
    const localProgress = Math.min(1, (transitionProgress - localStart) / segmentSize);
    const currentId = ecosystemOrder[stageIndex];
    const incomingId = ecosystemOrder[stageIndex + 1];

    if (directRenderLayers.has(currentId)) {
      return {
        cards: [
          {
            id: currentId,
            tone: 'dark' as const,
            y: 0,
          },
        ],
        viewportHeight: currentHeight + tailSpace,
        currentId,
        incomingId,
      };
    }

    const incomingStartY = currentHeight + nextHeight + 64;
    const collisionY = currentHeight + gap;
    const switchThreshold = 0.58;

    let currentY = 0;
    let incomingY = incomingStartY;
    let currentTone: 'dark' | 'light' = 'dark';
    let incomingTone: 'dark' | 'light' = 'light';

    if (localProgress <= switchThreshold) {
      const entryProgress = localProgress / switchThreshold;
      incomingY = incomingStartY - (incomingStartY - collisionY) * entryProgress;
    } else {
      const takeoverProgress = (localProgress - switchThreshold) / (1 - switchThreshold);
      currentTone = 'light';
      incomingTone = 'dark';
      currentY = -(currentHeight + gap) * takeoverProgress;
      incomingY = collisionY - collisionY * takeoverProgress;
    }

    const cards: CardStage[] = [
      {
        id: currentId,
        tone: currentTone,
        y: currentY,
      },
      {
        id: incomingId,
        tone: incomingTone,
        y: incomingY,
      },
    ];

    return {
      cards,
      viewportHeight: Math.max(currentHeight, nextHeight) + collisionY + tailSpace,
      currentId,
      incomingId,
    };
  }, [activeModuleId, currentHeight, isManualSelection, nextHeight, scrollProgress]);

  const currentLayer = ecosystemLayersData[state.currentId];
  const incomingLayer = ecosystemLayersData[state.incomingId];
  const useDebugBlock = directRenderLayers.has(activeModuleId);
  const visibleCards = state.cards.length > 0
    ? state.cards
    : [
        {
          id: activeModuleId,
          tone: 'dark' as const,
          y: 0,
        },
      ];

  return (
    <div className="mx-auto w-full max-w-[620px]">
      <div
        className={useDebugBlock ? 'relative' : 'relative overflow-hidden'}
        style={{
          height: `${state.viewportHeight}px`,
          background: 'rgba(255,0,0,0.05)',
        }}
      >
        {useDebugBlock ? (
          <div
            style={{
              position: 'relative',
              opacity: 1,
              transform: 'none',
            }}
          >
            <EcosystemDetailCard
              layer={ecosystemLayersData[activeModuleId]}
              tone="dark"
            />
          </div>
        ) : (
          visibleCards.map((card) => (
            <div
              key={`${card.id}-${card.tone}`}
              className="absolute left-0 top-0 w-full transition-transform duration-200 ease-out"
              style={{ transform: `translateY(${card.y}px)` }}
            >
              <EcosystemDetailCard
                layer={ecosystemLayersData[card.id]}
                tone={card.tone}
              />
            </div>
          ))
        )}
      </div>

      <div className="pointer-events-none absolute left-0 top-0 -z-10 w-full opacity-0">
        <div ref={currentMeasureRef}>
          <EcosystemDetailCard layer={currentLayer} tone="light" />
        </div>
        <div ref={nextMeasureRef} className="mt-5">
          <EcosystemDetailCard layer={incomingLayer} tone="dark" />
        </div>
      </div>
    </div>
  );
};
