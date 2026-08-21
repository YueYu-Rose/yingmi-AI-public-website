import React from 'react';
import { Bot, Database, Cpu, Layers } from 'lucide-react';

interface EcosystemArchitectureProps {
  scrollProgress: number; // 0 to 1
  onSelectModule?: (moduleId: string) => void;
  inspectedModule?: string | null;
}

export const EcosystemArchitecture: React.FC<EcosystemArchitectureProps> = ({
  scrollProgress,
  onSelectModule,
  inspectedModule,
}) => {
  // ===========================================================================
  // ANTIMETAL SPATIAL 3D ARCHITECTURE CAPABILITY STACK
  //
  // Spatial Coordinates:
  // - Global perspective: 1200px
  // - Settled target: rotateY(0deg), rotateX(0deg) -> Stable front-facing readable plane
  // - Entry: starts at rotateY(-10deg), rotateX(6deg), translateZ(-60px)
  // - Settles into clean, front-facing cards with subtle layered Z-depth and soft drop shadows
  //
  // Directional Capability Growth:
  // 盈米MCP + 盈米Skills -> (↑) 盈米实验室 -> (↑) 盈米智能体 -> (↑) AI小顾
  // Clean arrows without heavy endpoint dots
  // No "L1/L2/L3/L4" tags; clean Chinese category labels
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Step 1: 盈米MCP (Foundation Left) - Visible from start [0.00 - 0.20]
  // ---------------------------------------------------------------------------
  const mcpEntry = Math.min(1, Math.max(0, scrollProgress / 0.08 + 0.3));
  const mcpOpacity = 1;
  const mcpRotateY = -6 * (1 - Math.min(1, mcpEntry));
  const mcpRotateX = 4 * (1 - Math.min(1, mcpEntry));
  const mcpTranslateZ = -20 + Math.min(1, mcpEntry) * 20;
  const mcpTranslateY = (1 - Math.min(1, mcpEntry)) * 8;

  // ---------------------------------------------------------------------------
  // Step 2: 盈米Skills (Foundation Right) - Reveals [0.08 - 0.28]
  // ---------------------------------------------------------------------------
  const skillsEntry = Math.min(1, Math.max(0, (scrollProgress - 0.06) / 0.16));
  const skillsOpacity = Math.max(0.4, skillsEntry);
  const skillsRotateY = -6 * (1 - skillsEntry);
  const skillsRotateX = 4 * (1 - skillsEntry);
  const skillsTranslateZ = -20 + skillsEntry * 20;
  const skillsTranslateY = (1 - skillsEntry) * 8;

  // ---------------------------------------------------------------------------
  // Step 3: 盈米实验室 - Connector 1 draws [0.24 - 0.38], Lab reveals [0.30 - 0.46]
  // ---------------------------------------------------------------------------
  const conn1Draw = Math.min(1, Math.max(0, (scrollProgress - 0.24) / 0.14));
  const labEntry = Math.min(1, Math.max(0, (scrollProgress - 0.30) / 0.16));
  const labOpacity = labEntry;
  const labRotateY = -8 * (1 - labEntry);
  const labRotateX = 5 * (1 - labEntry);
  const labTranslateZ = -40 + labEntry * 55;
  const labTranslateY = (1 - labEntry) * 12;
  const isLabSettled = labEntry >= 0.85;

  // ---------------------------------------------------------------------------
  // Step 4: 盈米智能体 - Connector 2 draws [0.44 - 0.58], Agents reveals [0.50 - 0.66]
  // ---------------------------------------------------------------------------
  const conn2Draw = Math.min(1, Math.max(0, (scrollProgress - 0.44) / 0.14));
  const agentsEntry = Math.min(1, Math.max(0, (scrollProgress - 0.50) / 0.16));
  const agentsOpacity = agentsEntry;
  const agentsRotateY = -8 * (1 - agentsEntry);
  const agentsRotateX = 5 * (1 - agentsEntry);
  const agentsTranslateZ = -40 + agentsEntry * 70;
  const agentsTranslateY = (1 - agentsEntry) * 12;
  const isAgentsSettled = agentsEntry >= 0.85;

  // ---------------------------------------------------------------------------
  // Step 5: AI小顾 - Connector 3 draws [0.64 - 0.78], AI小顾 reveals [0.70 - 0.86]
  // ---------------------------------------------------------------------------
  const conn3Draw = Math.min(1, Math.max(0, (scrollProgress - 0.64) / 0.14));
  const xiaoguEntry = Math.min(1, Math.max(0, (scrollProgress - 0.70) / 0.16));
  const xiaoguOpacity = xiaoguEntry;
  const xiaoguRotateY = -8 * (1 - xiaoguEntry);
  const xiaoguRotateX = 5 * (1 - xiaoguEntry);
  const xiaoguTranslateZ = -40 + xiaoguEntry * 85;
  const xiaoguTranslateY = (1 - xiaoguEntry) * 12;
  const isXiaoguSettled = xiaoguEntry >= 0.85;

  return (
    <div
      id="ecosystem-3d-stage"
      className="relative w-full max-w-2xl h-[480px] lg:h-[510px] flex items-center justify-center select-none overflow-visible px-2 sm:px-4"
      style={{
        perspective: '1200px',
        perspectiveOrigin: '50% 50%',
      }}
    >
      {/* ------------------------------------------------------------------- */}
      {/* 3D Master Architectural Capability Stack Container                   */}
      {/* ------------------------------------------------------------------- */}
      <div
        className="relative w-full h-full flex flex-col justify-between items-center py-1"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* ================================================================= */}
        {/* TIER 4 (TOP APEX): AI小顾                                         */}
        {/* ================================================================= */}
        <div
          className="relative z-40 w-full flex justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {xiaoguOpacity > 0.01 && (
            <div
              id="spatial-module-xiaogu"
              onClick={() => onSelectModule?.('xiaogu')}
              style={{
                opacity: xiaoguOpacity,
                transform: `translate3d(0, ${xiaoguTranslateY}px, ${xiaoguTranslateZ}px) rotateX(${xiaoguRotateX}deg) rotateY(${xiaoguRotateY}deg)`,
                transformStyle: 'preserve-3d',
                boxShadow: isXiaoguSettled
                  ? '0 12px 28px -6px rgba(30, 58, 138, 0.18), 0 4px 10px rgba(15, 23, 42, 0.06)'
                  : '0 6px 14px rgba(30, 58, 138, 0.10)',
              }}
              className={`relative w-full max-w-lg p-3.5 sm:p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                isXiaoguSettled
                  ? 'bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 text-white border-blue-300/80 shadow-md'
                  : 'bg-blue-800/90 text-white border-blue-400/50'
              } ${inspectedModule === 'xiaogu' ? 'ring-2 ring-sky-300' : ''}`}
            >
              {/* Top Edge Light Reflection */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-300/60 to-transparent pointer-events-none rounded-t-xl" />

              <div className="flex items-center justify-between pb-1.5 border-b border-white/15 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white tracking-wide">
                    AI小顾
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold tracking-tight">AI小顾</div>
                    <div className="text-[11px] text-blue-100/90 mt-0.5">
                      贯通买方投顾全链路 · 账户诊断 · 智能定投 · 伴随答疑
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ================================================================= */}
        {/* ARCHITECTURAL CONNECTOR 3: 盈米智能体 -> (↑) AI小顾               */}
        {/* Direction: Bottom (Agents) -> Top (AI小顾)                        */}
        {/* Clean solid line + clear directional arrowhead, NO dots or particles */}
        {/* ================================================================= */}
        <div className="relative w-full flex justify-center h-7 my-0.5 overflow-visible">
          {conn3Draw > 0 && (
            <svg
              width="240"
              height="28"
              viewBox="0 0 240 28"
              className="overflow-visible"
            >
              {/* Solid Connecting Line */}
              <line
                x1="120"
                y1="28"
                x2="120"
                y2="4"
                stroke="#2563eb"
                strokeWidth="1.25"
                strokeLinecap="round"
                opacity={Math.min(1, conn3Draw * 1.2)}
              />

              {/* Clear Directional Arrowhead pointing UP */}
              <path
                d="M 115 8 L 120 2 L 125 8"
                fill="none"
                stroke="#2563eb"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={Math.min(1, conn3Draw * 1.2)}
              />
            </svg>
          )}
        </div>

        {/* ================================================================= */}
        {/* TIER 3 (UPPER): 盈米智能体                                        */}
        {/* ================================================================= */}
        <div
          className="relative z-30 w-full flex justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {agentsOpacity > 0.01 && (
            <div
              id="spatial-module-agents"
              onClick={() => onSelectModule?.('agents')}
              style={{
                opacity: agentsOpacity,
                transform: `translate3d(0, ${agentsTranslateY}px, ${agentsTranslateZ}px) rotateX(${agentsRotateX}deg) rotateY(${agentsRotateY}deg)`,
                transformStyle: 'preserve-3d',
                boxShadow: isAgentsSettled
                  ? '0 10px 22px -6px rgba(15, 23, 42, 0.08), 0 3px 8px rgba(37, 99, 235, 0.04)'
                  : '0 4px 10px rgba(15, 23, 42, 0.04)',
              }}
              className={`relative w-full max-w-lg p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                isAgentsSettled
                  ? 'bg-white/95 backdrop-blur-md text-slate-900 border-sky-300/80 shadow-xs'
                  : 'bg-white/85 text-slate-700 border-sky-200'
              } ${inspectedModule === 'agents' ? 'ring-2 ring-blue-500' : ''}`}
            >
              {/* Top Edge Highlight */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/40 to-transparent pointer-events-none rounded-t-xl" />

              <div className="pb-1 border-b border-slate-100 mb-1.5">
                <span className="text-xs font-bold text-slate-900">
                  盈米智能体
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { title: '且慢官方策略', tag: '长赢·四笔钱' },
                  { title: '大V认证模型', tag: '专栏深度策略' },
                  { title: '机构私有定制', tag: '业务规则编排' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-1.5 rounded-lg bg-slate-50/90 border border-slate-200/80 text-center"
                  >
                    <div className="text-[11px] font-bold text-slate-800">{item.title}</div>
                    <div className="text-[9px] text-blue-600 mt-0.5">{item.tag}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ================================================================= */}
        {/* ARCHITECTURAL CONNECTOR 2: 盈米实验室 -> (↑) 盈米智能体             */}
        {/* Direction: Bottom (Lab) -> Top (Agents)                           */}
        {/* Clean solid line + clear directional arrowhead, NO dots or particles */}
        {/* ================================================================= */}
        <div className="relative w-full flex justify-center h-7 my-0.5 overflow-visible">
          {conn2Draw > 0 && (
            <svg
              width="240"
              height="28"
              viewBox="0 0 240 28"
              className="overflow-visible"
            >
              {/* Solid Connecting Line */}
              <line
                x1="120"
                y1="28"
                x2="120"
                y2="4"
                stroke="#0284c7"
                strokeWidth="1.25"
                strokeLinecap="round"
                opacity={Math.min(1, conn2Draw * 1.2)}
              />

              {/* Clear Directional Arrowhead pointing UP */}
              <path
                d="M 115 8 L 120 2 L 125 8"
                fill="none"
                stroke="#0284c7"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={Math.min(1, conn2Draw * 1.2)}
              />
            </svg>
          )}
        </div>

        {/* ================================================================= */}
        {/* TIER 2 (MIDDLE): 盈米实验室                                       */}
        {/* ================================================================= */}
        <div
          className="relative z-20 w-full flex justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {labOpacity > 0.01 && (
            <div
              id="spatial-module-lab"
              onClick={() => onSelectModule?.('lab')}
              style={{
                opacity: labOpacity,
                transform: `translate3d(0, ${labTranslateY}px, ${labTranslateZ}px) rotateX(${labRotateX}deg) rotateY(${labRotateY}deg)`,
                transformStyle: 'preserve-3d',
                boxShadow: isLabSettled
                  ? '0 10px 22px -6px rgba(15, 23, 42, 0.08), 0 3px 8px rgba(37, 99, 235, 0.04)'
                  : '0 4px 10px rgba(15, 23, 42, 0.03)',
              }}
              className={`relative w-full max-w-lg p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                isLabSettled
                  ? 'bg-gradient-to-r from-sky-50/95 via-white/95 to-blue-50/95 text-slate-900 border-blue-300/90 shadow-xs'
                  : 'bg-white/85 text-slate-700 border-blue-200'
              } ${inspectedModule === 'lab' ? 'ring-2 ring-blue-500' : ''}`}
            >
              {/* Top Edge Highlight */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/40 to-transparent pointer-events-none rounded-t-xl" />

              <div className="pb-1 border-b border-slate-200/60 mb-1.5">
                <span className="text-xs font-bold text-slate-900">
                  盈米实验室
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 min-h-[28px]">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <Layers className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-xs text-slate-600">
                    汇聚 MCP 数据管道与 Skills 规则链 · 沙箱运行验证
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ================================================================= */}
        {/* ARCHITECTURAL CONNECTOR 1: 盈米实验室 -> (↓) 盈米MCP / 盈米Skills   */}
        {/* Symmetrical, smooth Bezier curves curving down-left & down-right   */}
        {/* Clean solid paths with refined small sharp arrowheads, NO dots     */}
        {/* ================================================================= */}
        <div className="relative w-full flex justify-center h-9 my-0.5 overflow-visible">
          {conn1Draw > 0 && (
            <svg
              width="440"
              height="36"
              viewBox="0 0 440 36"
              className="overflow-visible w-full max-w-lg"
            >
              <defs>
                <filter id="branch-soft-glow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#2563eb" floodOpacity="0.18" />
                </filter>
              </defs>

              {/* Left Branch (MCP): Underlay Soft Highlight */}
              <path
                d="M 185 2 C 185 18, 110 14, 110 30"
                fill="none"
                stroke="#93c5fd"
                strokeWidth="2.75"
                strokeLinecap="round"
                opacity={0.35 * Math.min(1, conn1Draw * 1.2)}
              />
              {/* Left Branch (MCP): Crisp Primary Bezier Curve */}
              <path
                d="M 185 2 C 185 18, 110 14, 110 30"
                fill="none"
                stroke="#2563eb"
                strokeWidth="1.35"
                strokeLinecap="round"
                filter="url(#branch-soft-glow)"
                opacity={Math.min(1, conn1Draw * 1.2)}
              />
              {/* Left Branch (MCP): Refined, sharp, elegant Arrowhead */}
              <path
                d="M 106.5 27 L 110 33 L 113.5 27"
                fill="none"
                stroke="#2563eb"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#branch-soft-glow)"
                opacity={Math.min(1, conn1Draw * 1.2)}
              />

              {/* Right Branch (Skills): Underlay Soft Highlight */}
              <path
                d="M 255 2 C 255 18, 330 14, 330 30"
                fill="none"
                stroke="#93c5fd"
                strokeWidth="2.75"
                strokeLinecap="round"
                opacity={0.35 * Math.min(1, conn1Draw * 1.2)}
              />
              {/* Right Branch (Skills): Crisp Primary Bezier Curve */}
              <path
                d="M 255 2 C 255 18, 330 14, 330 30"
                fill="none"
                stroke="#2563eb"
                strokeWidth="1.35"
                strokeLinecap="round"
                filter="url(#branch-soft-glow)"
                opacity={Math.min(1, conn1Draw * 1.2)}
              />
              {/* Right Branch (Skills): Refined, sharp, elegant Arrowhead */}
              <path
                d="M 326.5 27 L 330 33 L 333.5 27"
                fill="none"
                stroke="#2563eb"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#branch-soft-glow)"
                opacity={Math.min(1, conn1Draw * 1.2)}
              />
            </svg>
          )}
        </div>

        {/* ================================================================= */}
        {/* TIER 1 (BOTTOM FOUNDATION): 盈米MCP + 盈米Skills                  */}
        {/* ================================================================= */}
        <div
          className="relative z-10 w-full grid grid-cols-2 gap-3 max-w-lg mx-auto"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Left: 盈米MCP */}
          <div
            id="spatial-module-mcp"
            onClick={() => onSelectModule?.('mcp')}
            style={{
              opacity: mcpOpacity,
              transform: `translate3d(0, ${mcpTranslateY}px, ${mcpTranslateZ}px) rotateX(${mcpRotateX}deg) rotateY(${mcpRotateY}deg)`,
              transformStyle: 'preserve-3d',
              boxShadow: '0 8px 18px -4px rgba(15, 23, 42, 0.06), 0 2px 6px rgba(37, 99, 235, 0.03)',
            }}
            className={`p-3 rounded-xl bg-white/95 backdrop-blur-md border border-sky-300/80 hover:border-blue-400 transition-all cursor-pointer relative ${
              inspectedModule === 'mcp' ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            {/* Top Edge Highlight */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none rounded-t-xl" />
            
            <div className="pb-1 border-b border-slate-100 mb-1.5">
              <span className="text-xs font-bold text-slate-900">盈米MCP</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <Database className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span className="text-[10px] text-slate-600">72 项金融工具与数据协议</span>
            </div>
          </div>

          {/* Right: 盈米Skills */}
          <div
            id="spatial-module-skills"
            onClick={() => onSelectModule?.('skills')}
            style={{
              opacity: skillsOpacity,
              transform: `translate3d(0, ${skillsTranslateY}px, ${skillsTranslateZ}px) rotateX(${skillsRotateX}deg) rotateY(${skillsRotateY}deg)`,
              transformStyle: 'preserve-3d',
              boxShadow: '0 8px 18px -4px rgba(15, 23, 42, 0.06), 0 2px 6px rgba(37, 99, 235, 0.03)',
            }}
            className={`p-3 rounded-xl bg-white/95 backdrop-blur-md border border-sky-300/80 hover:border-blue-400 transition-all cursor-pointer relative ${
              inspectedModule === 'skills' ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            {/* Top Edge Highlight */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none rounded-t-xl" />
            
            <div className="pb-1 border-b border-slate-100 mb-1.5">
              <span className="text-xs font-bold text-slate-900">盈米Skills</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <Cpu className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="text-[10px] text-slate-600">投顾专家规则沉淀与调度</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
