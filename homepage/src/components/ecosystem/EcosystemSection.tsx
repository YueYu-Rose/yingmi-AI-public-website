import React, { useState, useEffect, useRef } from 'react';
import { EcosystemArchitecture } from './EcosystemArchitecture';
import { EcosystemVerticalTakeover } from './EcosystemVerticalTakeover';

interface EcosystemSectionProps {
  onOpenConsole?: () => void;
}

const ORDERED_LAYER_KEYS = ['mcp', 'skills', 'lab', 'agents', 'xiaogu'];

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({ onOpenConsole: _onOpenConsole }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0.0);
  const [activeModuleId, setActiveModuleId] = useState<string>('mcp');
  const [manualSelectedModule, setManualSelectedModule] = useState<string | null>(null);
  const lastScrollYRef = useRef<number>(0);
  const prevActiveRef = useRef<string>('mcp');

  // ---------------------------------------------------------------------------
  // Pinned Scroll Storytelling Engine
  // - 5-step synchronized progression:
  //   0.00 - 0.20 → 盈米MCP
  //   0.20 - 0.40 → 盈米Skills
  //   0.40 - 0.60 → 盈米实验室
  //   0.60 - 0.80 → 盈米智能体
  //   0.80 - 1.00 → AI小顾
  // ---------------------------------------------------------------------------
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!trackRef.current) {
            ticking = false;
            return;
          }

          const currentY = window.scrollY;
          // If user scrolls by more than 10px after clicking, resume scroll-driven takeover
          if (Math.abs(currentY - lastScrollYRef.current) > 10) {
            setManualSelectedModule(null);
            lastScrollYRef.current = currentY;
          }

          const rect = trackRef.current.getBoundingClientRect();
          const stickyTopOffset = 80;
          const scrollableDistance = trackRef.current.clientHeight - window.innerHeight;

          if (scrollableDistance > 0) {
            const currentScroll = -(rect.top - stickyTopOffset);
            const rawProgress = currentScroll / scrollableDistance;
            const progress = Math.max(0.0, Math.min(1.0, rawProgress));
            setScrollProgress(progress);

            // Automated active module synchronization with scroll
            let nextModule = 'mcp';
            if (progress < 0.20) {
              nextModule = 'mcp';
            } else if (progress < 0.40) {
              nextModule = 'skills';
            } else if (progress < 0.60) {
              nextModule = 'lab';
            } else if (progress < 0.80) {
              nextModule = 'agents';
            } else {
              nextModule = 'xiaogu';
            }

            if (nextModule !== prevActiveRef.current) {
              prevActiveRef.current = nextModule;
              setActiveModuleId(nextModule);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Left flow node click interaction: immediately focuses the clicked layer
  const handleSelectModule = (moduleId: string) => {
    lastScrollYRef.current = window.scrollY;
    setManualSelectedModule(moduleId);
    setActiveModuleId(moduleId);
    prevActiveRef.current = moduleId;
  };

  const currentDisplayModule = manualSelectedModule || activeModuleId;

  return (
    <section
      id="ecosystem-section"
      className="relative w-full bg-white text-slate-900 border-t border-slate-200/80 scroll-mt-20"
    >
      {/* =================================================================== */}
      {/* Unified Ecosystem Storytelling Track                                */}
      {/* =================================================================== */}
      <div ref={trackRef} className="relative w-full h-[320vh]">
        {/* Sticky Viewport Stage: Centered vertically within view */}
        <div className="sticky top-20 min-h-[calc(100vh-5rem)] w-full flex flex-col justify-center py-4 sm:py-6 overflow-hidden z-10">
          
          {/* Subtle Blueprint Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c706_1px,transparent_1px),linear-gradient(to_bottom,#0284c706_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[650px] h-[450px] bg-radial from-blue-50/50 via-sky-50/20 to-transparent blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-5 sm:gap-6">
            
            {/* 1. Dedicated Section Header (No 01-05 Tabs) */}
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto shrink-0">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
                盈米 AI 生态图谱
              </h2>
              <p className="text-xs sm:text-sm lg:text-base text-slate-600 mt-1.5 leading-relaxed max-w-2xl">
                从底层协议到上层应用，构建连接金融数据、专业能力与智能体的全链路 AI 基础设施。
              </p>
            </div>

            {/* 2. Interactive Area: Left Flow (Full Visible) + Right Auto-height Takeover Card */}
            <div className="relative w-full flex items-start justify-center">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start w-full max-w-6xl mx-auto">
                
                {/* Left Column (Col-span 7): 3D Architecture Stack with Click Support */}
                <div className="lg:col-span-7 flex flex-col items-center justify-center">
                  <EcosystemArchitecture
                    scrollProgress={scrollProgress}
                    onSelectModule={handleSelectModule}
                    inspectedModule={currentDisplayModule}
                  />
                </div>

                {/* Right Column (Col-span 5): Compact Auto-height Vertical Takeover */}
                <div className="lg:col-span-5 relative w-full pt-1">
                  <EcosystemVerticalTakeover
                    scrollProgress={scrollProgress}
                    activeModuleId={activeModuleId}
                    manualSelectedModule={manualSelectedModule}
                  />
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;
