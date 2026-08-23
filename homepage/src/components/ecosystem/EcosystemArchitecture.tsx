import React from 'react';
import { ecosystemFlowNodes } from '../../data/ecosystemData';

interface EcosystemArchitectureProps {
  activeModuleId: string;
  canSelect: boolean;
  scrollProgress: number;
  onSelectModule?: (moduleId: string) => void;
}

const nodeStyleMap = {
  hero: 'px-5 py-5',
  wide: 'px-5 py-5',
  half: 'px-4 py-4',
} as const;

export const EcosystemArchitecture: React.FC<EcosystemArchitectureProps> = ({
  activeModuleId,
  canSelect,
  scrollProgress,
  onSelectModule,
}) => {
  const topNode = ecosystemFlowNodes[0];
  const agentNode = ecosystemFlowNodes[1];
  const labNode = ecosystemFlowNodes[2];
  const bottomNodes = ecosystemFlowNodes.slice(3);

  const revealCount = (() => {
    if (scrollProgress < 0.24) {
      return 2;
    }
    if (scrollProgress < 0.46) {
      return 3;
    }
    if (scrollProgress < 0.7) {
      return 4;
    }
    return 5;
  })();

  const isVisible = (id: string) => {
    if (id === 'mcp' || id === 'skills') {
      return true;
    }

    if (id === 'lab') {
      return revealCount >= 3;
    }

    if (id === 'agents') {
      return revealCount >= 4;
    }

    return revealCount >= 5;
  };

  const renderNode = (id: string, name: string, step: string, caption: string, size: 'hero' | 'wide' | 'half', chips?: string[]) => {
    const isActive = activeModuleId === id;
    const visible = isVisible(id);

    return (
      <button
        type="button"
        onClick={() => canSelect && onSelectModule?.(id)}
        className={`w-full rounded-[24px] border text-left transition-all duration-300 ${
          isActive
            ? 'border-blue-500/45 bg-[linear-gradient(135deg,#1d4ed8_0%,#312e81_100%)] text-white shadow-[0_22px_50px_-28px_rgba(37,99,235,0.75)]'
            : 'border-[#bfe4ff] bg-white/92 text-slate-900 shadow-[0_18px_40px_-28px_rgba(59,130,246,0.22)]'
        } ${nodeStyleMap[size]} ${canSelect ? 'cursor-pointer hover:-translate-y-0.5' : 'cursor-default'}`}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0px) scale(1)' : 'translateY(22px) scale(0.985)',
          pointerEvents: visible ? 'auto' : 'none',
        }}
      >
        <div className="flex items-center gap-3">
          <span className={`inline-flex h-9 min-w-9 items-center justify-center rounded-full border px-2 text-xs font-semibold ${
            isActive
              ? 'border-white/20 bg-white/10 text-white'
              : 'border-blue-200 bg-blue-50 text-blue-700'
          }`}>
            {step}
          </span>
          <div className="min-w-0">
            <div className={`text-lg font-bold tracking-[-0.02em] ${isActive ? 'text-white' : 'text-slate-900'}`}>
              {name}
            </div>
            <div className={`mt-1 text-sm leading-6 ${isActive ? 'text-blue-100' : 'text-slate-600'}`}>
              {caption}
            </div>
          </div>
        </div>

        {chips && chips.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-3">
            {chips.map((chip) => (
              <div
                key={chip}
                className={`rounded-2xl border px-3 py-3 text-center text-sm font-medium ${
                  isActive
                    ? 'border-white/12 bg-white/10 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                {chip}
              </div>
            ))}
          </div>
        )}
      </button>
    );
  };

  return (
    <div className="mx-auto w-full max-w-[560px]">
      <div className="rounded-[30px] border border-white/70 bg-white/66 p-5 shadow-[0_24px_60px_-36px_rgba(30,41,59,0.26)] backdrop-blur-xl sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600/80">
              AI Architecture Flow
            </p>
            <h3 className="mt-2 text-[22px] font-bold tracking-[-0.03em] text-slate-900">
              从协议到应用的完整架构
            </h3>
          </div>
          <div className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            {canSelect ? '点击查看详情' : 'Scroll Storytelling'}
          </div>
        </div>

        <div className="space-y-5">
          {renderNode(topNode.id, topNode.name, topNode.step, topNode.caption, topNode.size)}

          <div
            className="flex justify-center transition-all duration-300"
            style={{
              opacity: isVisible('xiaogu') ? 1 : 0,
              transform: isVisible('xiaogu') ? 'translateY(0px)' : 'translateY(10px)',
            }}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600">
              ↑
            </div>
          </div>

          {renderNode(agentNode.id, agentNode.name, agentNode.step, agentNode.caption, agentNode.size, agentNode.chips)}

          <div
            className="flex justify-center transition-all duration-300"
            style={{
              opacity: isVisible('agents') ? 1 : 0,
              transform: isVisible('agents') ? 'translateY(0px)' : 'translateY(10px)',
            }}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600">
              ↑
            </div>
          </div>

          {renderNode(labNode.id, labNode.name, labNode.step, labNode.caption, labNode.size)}

          <div className="grid grid-cols-2 gap-5 pt-2">
            {bottomNodes.map((node) => (
              <div key={node.id} className="relative pt-7">
                <svg
                  className="pointer-events-none absolute left-1/2 top-0 h-8 w-[70%] -translate-x-1/2 transition-opacity duration-300"
                  viewBox="0 0 100 36"
                  fill="none"
                  style={{ opacity: isVisible('lab') ? 1 : 0 }}
                >
                  <path
                    d={node.id === 'mcp' ? 'M99 4 C78 4 74 24 50 32' : 'M1 4 C22 4 26 24 50 32'}
                    stroke="#2f7dff"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
                {renderNode(node.id, node.name, node.step, node.caption, node.size)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
