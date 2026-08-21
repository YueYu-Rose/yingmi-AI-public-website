import React, { useEffect, useRef, useState } from 'react';
import { EcosystemArchitecture } from './EcosystemArchitecture';
import { EcosystemVerticalTakeover } from './EcosystemVerticalTakeover';

interface EcosystemSectionProps {
  onOpenConsole?: () => void;
}

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({
  onOpenConsole: _onOpenConsole,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeModuleId, setActiveModuleId] = useState<string>('mcp');

  useEffect(() => {
    let ticking = false;

    const resolveModuleFromProgress = (progress: number) => {
      const segmentSize = 1 / 5;

      if (progress < segmentSize) {
        return 'mcp';
      }
      if (progress < segmentSize * 2) {
        return 'skills';
      }
      if (progress < segmentSize * 3) {
        return 'lab';
      }
      if (progress < segmentSize * 4) {
        return 'agents';
      }
      return 'xiaogu';
    };

    const handleScroll = () => {
      if (ticking) {
        return;
      }

      ticking = true;
      window.requestAnimationFrame(() => {
        if (!trackRef.current) {
          ticking = false;
          return;
        }

        const rect = trackRef.current.getBoundingClientRect();
        const stickyTopOffset = 80;
        const trackStartY = window.scrollY + rect.top;
        const scrollableDistance = trackRef.current.clientHeight - window.innerHeight + stickyTopOffset;
        const currentScroll = window.scrollY - trackStartY + stickyTopOffset;
        const rawProgress = scrollableDistance > 0 ? currentScroll / scrollableDistance : 0;
        const progress = Math.max(0, Math.min(1, rawProgress));
        const nextModuleId = resolveModuleFromProgress(progress);

        setScrollProgress(progress);
        setActiveModuleId(nextModuleId);

        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      id="ecosystem-section"
      className="relative overflow-hidden w-full bg-white text-slate-900 border-t border-slate-200/80 scroll-mt-20"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c706_1px,transparent_1px),linear-gradient(to_bottom,#0284c706_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-radial from-blue-50/50 via-sky-50/20 to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div ref={trackRef} className="relative w-full h-[560vh]">
          <div className="sticky top-20 z-10 w-full min-h-[calc(100vh-5rem)] pt-1 sm:pt-2 pb-16 sm:pb-20 flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col items-center justify-center">
                <EcosystemArchitecture scrollProgress={scrollProgress} />
              </div>

              <div className="lg:col-span-5 relative w-full">
                <EcosystemVerticalTakeover activeModuleId={activeModuleId} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;
