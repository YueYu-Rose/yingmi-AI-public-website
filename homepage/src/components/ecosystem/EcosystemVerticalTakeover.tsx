import React from 'react';
import { ecosystemLayersData } from '../../data/ecosystemData';
import { EcosystemDetailCard } from './EcosystemDetailCard';

interface EcosystemVerticalTakeoverProps {
  activeModuleId: string;
}

const orderedModuleIds = ['mcp', 'skills', 'lab', 'agents', 'xiaogu'] as const;
const stepNumbers: Record<string, string> = {
  mcp: '01',
  skills: '02',
  lab: '03',
  agents: '04',
  xiaogu: '05',
};

export const EcosystemVerticalTakeover: React.FC<EcosystemVerticalTakeoverProps> = ({
  activeModuleId,
}) => {
  const currentId = orderedModuleIds.includes(activeModuleId as (typeof orderedModuleIds)[number])
    ? activeModuleId
    : 'mcp';
  const currentLayer = ecosystemLayersData[currentId] || ecosystemLayersData.mcp;

  return (
    <div className="relative w-full">
      <EcosystemDetailCard
        layer={currentLayer}
        tone="dark"
        stepNumber={stepNumbers[currentId]}
      />
    </div>
  );
};
