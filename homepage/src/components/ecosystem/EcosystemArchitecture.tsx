import React from 'react';
import { Database, Cpu, Layers } from 'lucide-react';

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
  // ARCHITECTURAL CAPABILITY STACK (Step-by-step Progressive Emergence)
  //
  // Final Form:
  //
  //         AI小顾 (05)
  //           ↑
  //       盈米智能体 (04)
  //           ↑
  //       盈米实验室 (03)
  //        ↑      ↑
  //   盈米MCP   盈米Skills (01 & 02)
  //
  // Progressive Emergence:
  // Step 01: MCP appears
  // Step 02: MCP + Skills appear
  // Step 03: MCP + Skills + 盈米实验室 appear (with upward arrows to lab)
  // Step 04: MCP + Skills + 盈米实验室 + 盈米智能体 appear (with upward arrow to agents)
  // Step 05: Complete flow with AI小顾 (with upward arrow to xiaogu)
  //
  // Future layers are NOT rendered at all.
  // ===========================================================================

  const currentStep = Math.min(4, Math.max(0, Math.floor(scrollProgress * 5)));

  // If user clicks an existing layer, focus on it
  const stepMap: Record<string, number> = {
    mcp: 0,
    skills: 1,
    lab: 2,
    agents: 3,
    xiaogu: 4,
  };

  const inspectedStepIndex = inspectedModule ? stepMap[inspectedModule] ?? -1 : -1;
  const maxVisibleStep = Math.max(currentStep, inspectedStepIndex >= 0 ? inspectedStepIndex : 0);

  // Visible flags for each node based on scroll step (NO future previews)
  const isMcpVisible = maxVisibleStep >= 0;
  const isSkillsVisible = maxVisibleStep >= 1;
  const isLabVisible = maxVisibleStep >= 2;
  const isAgentsVisible = maxVisibleStep >= 3;
  const isXiaoguVisible = maxVisibleStep >= 4;

  // Active status
  const isXiaoguActive = inspectedModule === 'xiaogu' || (inspectedModule === null && currentStep === 4);
  const isAgentsActive = inspectedModule === 'agents' || (inspectedModule === null && currentStep === 3);
  const isLabActive = inspectedModule === 'lab' || (inspectedModule === null && currentStep === 2);
  const isSkillsActive = inspectedModule === 'skills' || (inspectedModule === null && currentStep === 1);
  const isMcpActive = inspectedModule === 'mcp' || (inspectedModule === null && currentStep === 0);

  return (
    <div
      id="ecosystem-3d-stage"
      className="relative w-full max-w-xl flex items-center justify-center select-none overflow-visible px-2 sm:px-4 min-h-[380px]"
    >
      {/* Master Architecture Stack Flow */}
      <div className="relative w-full flex flex-col justify-end items-center py-2">
        
        {/* ================================================================= */}
        {/* TIER 4 (TOP APEX): AI小顾 (Only appears in Step 05)                */}
        {/* ================================================================= */}
        {isXiaoguVisible && (
          <div className="relative z-40 w-full flex justify-center transition-all duration-300">
            <div
              id="spatial-module-xiaogu"
              onClick={() => onSelectModule?.('xiaogu')}
              className={`relative w-full max-w-md p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                isXiaoguActive
                  ? 'bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 text-white border-sky-300 ring-2 ring-sky-300/80 shadow-md scale-[1.02]'
                  : 'bg-white text-slate-900 border-slate-200/90 hover:border-blue-300 hover:bg-slate-50/80 shadow-2xs'
              }`}
            >
              {isXiaoguActive && (
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-300/60 to-transparent pointer-events-none rounded-t-xl" />
              )}

              <div className="flex flex-col items-center justify-center text-center">
                <div
                  className={`text-xs font-bold tracking-wide ${
                    isXiaoguActive ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  AI小顾
                </div>
                <div
                  className={`text-xs font-semibold ${
                    isXiaoguActive ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  官方旗舰智能体
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* CONNECTOR 3: 盈米智能体 向上支撑 (↑) AI小顾                        */}
        {/* ================================================================= */}
        {isXiaoguVisible && isAgentsVisible && (
          <div className="relative w-full flex justify-center h-5 my-0.5 overflow-visible">
            <svg width="240" height="20" viewBox="0 0 240 20" className="overflow-visible">
              <line
                x1="120"
                y1="18"
                x2="120"
                y2="5"
                stroke={isXiaoguActive || isAgentsActive ? '#2563eb' : '#94a3b8'}
                strokeWidth={isXiaoguActive || isAgentsActive ? '1.75' : '1.25'}
                strokeLinecap="round"
              />
              <path
                d="M 116 8 L 120 3 L 124 8"
                fill="none"
                stroke={isXiaoguActive || isAgentsActive ? '#2563eb' : '#94a3b8'}
                strokeWidth={isXiaoguActive || isAgentsActive ? '1.75' : '1.25'}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        {/* ================================================================= */}
        {/* TIER 3 (UPPER): 盈米智能体 (Appears in Step 04)                   */}
        {/* ================================================================= */}
        {isAgentsVisible && (
          <div className="relative z-30 w-full flex justify-center transition-all duration-300">
            <div
              id="spatial-module-agents"
              onClick={() => onSelectModule?.('agents')}
              className={`relative w-full max-w-md p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                isAgentsActive
                  ? 'bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 text-white border-sky-300 ring-2 ring-sky-300/80 shadow-md scale-[1.02]'
                  : 'bg-white text-slate-900 border-slate-200/90 hover:border-blue-300 hover:bg-slate-50/80 shadow-2xs'
              }`}
            >
              {isAgentsActive && (
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-300/60 to-transparent pointer-events-none rounded-t-xl" />
              )}

              <div
                className={`flex items-center justify-between pb-1 border-b mb-1.5 ${
                  isAgentsActive ? 'border-white/15' : 'border-slate-100'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-xs font-bold tracking-wide ${
                      isAgentsActive ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    盈米智能体
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { title: '且慢官方' },
                  { title: '大V' },
                  { title: '用户自建' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-1.5 rounded-md border text-center ${
                      isAgentsActive
                        ? 'bg-white/10 border-white/20 text-white'
                        : 'bg-slate-50/90 border-slate-200/80 text-slate-800'
                    }`}
                  >
                    <div
                      className={`text-xs font-semibold ${
                        isAgentsActive ? 'text-white' : 'text-slate-800'
                      }`}
                    >
                      {item.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* CONNECTOR 2: 盈米实验室 向上支撑 (↑) 盈米智能体                     */}
        {/* ================================================================= */}
        {isAgentsVisible && isLabVisible && (
          <div className="relative w-full flex justify-center h-5 my-0.5 overflow-visible">
            <svg width="240" height="20" viewBox="0 0 240 20" className="overflow-visible">
              <line
                x1="120"
                y1="18"
                x2="120"
                y2="5"
                stroke={isAgentsActive || isLabActive ? '#2563eb' : '#94a3b8'}
                strokeWidth={isAgentsActive || isLabActive ? '1.75' : '1.25'}
                strokeLinecap="round"
              />
              <path
                d="M 116 8 L 120 3 L 124 8"
                fill="none"
                stroke={isAgentsActive || isLabActive ? '#2563eb' : '#94a3b8'}
                strokeWidth={isAgentsActive || isLabActive ? '1.75' : '1.25'}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        {/* ================================================================= */}
        {/* TIER 2 (MIDDLE): 盈米实验室 (Appears in Step 03)                  */}
        {/* ================================================================= */}
        {isLabVisible && (
          <div className="relative z-20 w-full flex justify-center transition-all duration-300">
            <div
              id="spatial-module-lab"
              onClick={() => onSelectModule?.('lab')}
              className={`relative w-full max-w-md p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                isLabActive
                  ? 'bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 text-white border-sky-300 ring-2 ring-sky-300/80 shadow-md scale-[1.02]'
                  : 'bg-white text-slate-900 border-slate-200/90 hover:border-blue-300 hover:bg-slate-50/80 shadow-2xs'
              }`}
            >
              {isLabActive && (
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-300/60 to-transparent pointer-events-none rounded-t-xl" />
              )}

              <div
                className={`flex items-center justify-between pb-1 border-b mb-1.5 ${
                  isLabActive ? 'border-white/15' : 'border-slate-100'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-xs font-bold tracking-wide ${
                      isLabActive ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    盈米实验室
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { title: '提供专家投资Agent' },
                  { title: '搭建AI智能体' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-1.5 rounded-md border text-center flex items-center justify-center gap-1.5 ${
                      isLabActive
                        ? 'bg-white/10 border-white/20 text-white'
                        : 'bg-slate-50/90 border-slate-200/80 text-slate-800'
                    }`}
                  >
                    <Layers className={`w-3 h-3 shrink-0 ${isLabActive ? 'text-sky-300' : 'text-blue-600'}`} />
                    <span className={`text-xs font-medium ${isLabActive ? 'text-white' : 'text-slate-800'}`}>
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* CONNECTOR 1: 盈米MCP + 盈米Skills 向上支撑 (↑↑) 盈米实验室          */}
        {/* ================================================================= */}
        {isLabVisible && (
          <div className="relative w-full flex justify-center h-10 my-0.5 overflow-visible">
            <div className="relative w-full max-w-md h-full flex items-center justify-between px-12 sm:px-16 pointer-events-none">
              
              {/* Left Arrow (From 盈米MCP curving upward & inward to 盈米实验室) */}
              <div className="relative w-12 h-9 flex items-center justify-center">
                <svg
                  viewBox="0 0 1024 1024"
                  className={`w-full h-full transform transition-colors duration-200 ${
                    isMcpActive || isLabActive ? 'text-blue-600' : 'text-slate-400'
                  }`}
                  style={{
                    transform: 'rotate(-90deg)',
                  }}
                >
                  <path
                    fill="currentColor"
                    d="M274.04301178 886.44981019l-20.9904648-0.42497117c-0.11384419-19.37826134 0.57841335-40.28245911 2.58306107-62.55561562 0.83155757-15.12359984 3.75473701-30.54984137 5.76150606-46.67187598 3.26966176-15.85333403 5.63988369-32.53256879 10.31244529-49.05765427 7.87787665-33.47655634 19.87323609-67.68638242 34.8278374-101.76680794 14.7863099-34.19639104 33.73747874-67.77052812 55.92083269-99.71478407 22.06031736-32.02345191 47.33938479-62.5860212 75.80255405-89.94610389 28.31396973-27.46402738 58.99250454-52.59177396 91.65942362-73.83750431 32.70863838-21.15451357 66.89018018-38.93683491 101.26617634-53.34554978 34.4311505-14.35073212 69.27878689-24.50619972 102.74968638-32.30770884 4.76094996-0.96802918 9.26380594-1.88019693 13.41664406-2.72801796 15.84767718-3.47896536 26.63954087-4.78852712 26.63954088-4.78852712s-8.47962452-12.58650071-17.44998115-24.9735973c-8.86570482-12.16223664-18.25537577-24.21770015-18.25537577-24.21770015 59.68546919 10.54579053 115.93652074 28.55509314 167.11903088 52.32165917-50.97532786 19.29411563-96.78170514 44.80794251-136.26937623 74.6817898 0 0 1.75716035-14.32244785 4.03404419-28.74318355 2.27759094-14.17536964 5.10318964-28.33306162 5.10318964-28.33306161s-10.45669508 1.25440743-25.79313406 4.6407418c-4.02343758 0.8131728-8.38133668 1.6991776-12.98884446 2.62973012-32.40316825 7.56816388-66.14206121 17.38422022-99.46305406 31.27391872-33.26442431 13.9519239-66.34429374 31.15866031-98.00005012 51.6265732-31.60696601 20.55630124-61.28848026 44.88218872-88.70159596 71.46374684-27.5601939 26.47690631-52.04659463 56.09407384-73.39768388 87.09717067-21.47978269 30.92107243-39.82637524 63.41121482-54.12336725 96.5059335-14.46881896 32.97521763-26.09365444 66.07488606-33.70353762 98.48017563-4.54386818 15.98768432-6.80236724 32.14083163-9.98646907 47.47585639-1.92333044 15.61433194-4.78357737 30.53782056-5.57058722 45.17705225C274.62001091 847.76824083 273.94543105 867.83451707 274.04301178 886.44981019z"
                  />
                </svg>
              </div>

              {/* Right Arrow (From 盈米Skills curving upward & inward to 盈米实验室) */}
              {isSkillsVisible ? (
                <div className="relative w-12 h-9 flex items-center justify-center">
                  <svg
                    viewBox="0 0 1024 1024"
                    className={`w-full h-full transform transition-colors duration-200 ${
                      isSkillsActive || isLabActive ? 'text-blue-600' : 'text-slate-400'
                    }`}
                    style={{
                      transform: 'scaleX(-1) rotate(-90deg)',
                    }}
                  >
                    <path
                      fill="currentColor"
                      d="M274.04301178 886.44981019l-20.9904648-0.42497117c-0.11384419-19.37826134 0.57841335-40.28245911 2.58306107-62.55561562 0.83155757-15.12359984 3.75473701-30.54984137 5.76150606-46.67187598 3.26966176-15.85333403 5.63988369-32.53256879 10.31244529-49.05765427 7.87787665-33.47655634 19.87323609-67.68638242 34.8278374-101.76680794 14.7863099-34.19639104 33.73747874-67.77052812 55.92083269-99.71478407 22.06031736-32.02345191 47.33938479-62.5860212 75.80255405-89.94610389 28.31396973-27.46402738 58.99250454-52.59177396 91.65942362-73.83750431 32.70863838-21.15451357 66.89018018-38.93683491 101.26617634-53.34554978 34.4311505-14.35073212 69.27878689-24.50619972 102.74968638-32.30770884 4.76094996-0.96802918 9.26380594-1.88019693 13.41664406-2.72801796 15.84767718-3.47896536 26.63954087-4.78852712 26.63954088-4.78852712s-8.47962452-12.58650071-17.44998115-24.9735973c-8.86570482-12.16223664-18.25537577-24.21770015-18.25537577-24.21770015 59.68546919 10.54579053 115.93652074 28.55509314 167.11903088 52.32165917-50.97532786 19.29411563-96.78170514 44.80794251-136.26937623 74.6817898 0 0 1.75716035-14.32244785 4.03404419-28.74318355 2.27759094-14.17536964 5.10318964-28.33306162 5.10318964-28.33306161s-10.45669508 1.25440743-25.79313406 4.6407418c-4.02343758 0.8131728-8.38133668 1.6991776-12.98884446 2.62973012-32.40316825 7.56816388-66.14206121 17.38422022-99.46305406 31.27391872-33.26442431 13.9519239-66.34429374 31.15866031-98.00005012 51.6265732-31.60696601 20.55630124-61.28848026 44.88218872-88.70159596 71.46374684-27.5601939 26.47690631-52.04659463 56.09407384-73.39768388 87.09717067-21.47978269 30.92107243-39.82637524 63.41121482-54.12336725 96.5059335-14.46881896 32.97521763-26.09365444 66.07488606-33.70353762 98.48017563-4.54386818 15.98768432-6.80236724 32.14083163-9.98646907 47.47585639-1.92333044 15.61433194-4.78357737 30.53782056-5.57058722 45.17705225C274.62001091 847.76824083 273.94543105 867.83451707 274.04301178 886.44981019z"
                    />
                  </svg>
                </div>
              ) : (
                <div className="invisible w-12 h-9" />
              )}

            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TIER 1 (BOTTOM FOUNDATION): 盈米MCP + 盈米Skills                  */}
        {/* ================================================================= */}
        <div className="relative z-10 w-full grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          {/* Left: 盈米MCP (Always visible from Step 01) */}
          {isMcpVisible && (
            <div
              id="spatial-module-mcp"
              onClick={() => onSelectModule?.('mcp')}
              className={`p-2.5 rounded-xl border transition-all duration-200 cursor-pointer relative ${
                isMcpActive
                  ? 'bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 text-white border-sky-300 ring-2 ring-sky-300/80 shadow-md scale-[1.02]'
                  : 'bg-white text-slate-900 border-slate-200/90 hover:border-blue-300 hover:bg-slate-50/80 shadow-2xs'
              }`}
            >
              {isMcpActive && (
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-300/60 to-transparent pointer-events-none rounded-t-xl" />
              )}
              <div
                className={`flex items-center justify-between pb-1 border-b mb-1 ${
                  isMcpActive ? 'border-white/15' : 'border-slate-100'
                }`}
              >
                <span
                  className={`text-xs font-bold ${
                    isMcpActive ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  盈米MCP
                </span>
              </div>
              <div
                className={`text-[10px] font-medium mb-1.5 ${
                  isMcpActive ? 'text-sky-200' : 'text-blue-700'
                }`}
              >
                AI可理解的金融数据
              </div>
              <div className="flex items-center gap-1 flex-wrap">
                {['产品分析', '投研服务', '……'].map((tag, idx) => (
                  <span
                    key={idx}
                    className={`text-[9px] px-1.5 py-0.5 rounded border ${
                      isMcpActive
                        ? 'bg-white/15 border-white/25 text-white'
                        : 'bg-slate-50 border-slate-200/90 text-slate-600'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Right: 盈米Skills (Appears in Step 02) */}
          {isSkillsVisible ? (
            <div
              id="spatial-module-skills"
              onClick={() => onSelectModule?.('skills')}
              className={`p-2.5 rounded-xl border transition-all duration-200 cursor-pointer relative ${
                isSkillsActive
                  ? 'bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 text-white border-sky-300 ring-2 ring-sky-300/80 shadow-md scale-[1.02]'
                  : 'bg-white text-slate-900 border-slate-200/90 hover:border-blue-300 hover:bg-slate-50/80 shadow-2xs'
              }`}
            >
              {isSkillsActive && (
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-300/60 to-transparent pointer-events-none rounded-t-xl" />
              )}
              <div
                className={`flex items-center justify-between pb-1 border-b mb-1 ${
                  isSkillsActive ? 'border-white/15' : 'border-slate-100'
                }`}
              >
                <span
                  className={`text-xs font-bold ${
                    isSkillsActive ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  盈米Skills
                </span>
              </div>
              <div
                className={`text-[10px] font-medium mb-1.5 ${
                  isSkillsActive ? 'text-sky-200' : 'text-blue-700'
                }`}
              >
                AI可执行的SOP
              </div>
              <div className="flex items-center gap-1 flex-wrap">
                {['专家经验沉淀', '获取市场情报', '指定投资方案'].map((tag, idx) => (
                  <span
                    key={idx}
                    className={`text-[9px] px-1.5 py-0.5 rounded border ${
                      isSkillsActive
                        ? 'bg-white/15 border-white/25 text-white'
                        : 'bg-slate-50 border-slate-200/90 text-slate-600'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            // Invisible spacer to maintain layout balance during Step 01
            <div className="invisible p-2.5 rounded-xl" />
          )}
        </div>

      </div>
    </div>
  );
};
