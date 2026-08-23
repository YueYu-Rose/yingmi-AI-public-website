import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ecosystemLayersData, ecosystemOrder } from '../../data/ecosystemData';
import { EcosystemArchitecture } from './EcosystemArchitecture';
import { EcosystemVerticalTakeover } from './EcosystemVerticalTakeover';

interface EcosystemSectionProps {
  onOpenConsole?: () => void;
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({
  onOpenConsole: _onOpenConsole,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [trackHeight, setTrackHeight] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [sectionTop, setSectionTop] = useState(0);
  const [sectionBottom, setSectionBottom] = useState(0);
  const [isStickyActive, setIsStickyActive] = useState(false);
  const [manualModuleId, setManualModuleId] = useState<string | null>(null);
  const [manualAnchorProgress, setManualAnchorProgress] = useState<number | null>(null);

  useEffect(() => {
    const updateTrackHeight = () => {
      if (!stickyRef.current || typeof window === 'undefined') {
        return;
      }

      const stickyHeight = stickyRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;
      const transitionScreens = ecosystemOrder.length - 1;
      const narrativeDistance = viewportHeight * (transitionScreens + 0.9);
      setTrackHeight(stickyHeight + narrativeDistance);
    };

    updateTrackHeight();

    if (typeof ResizeObserver === 'undefined' || !stickyRef.current) {
      window.addEventListener('resize', updateTrackHeight);
      return () => window.removeEventListener('resize', updateTrackHeight);
    }

    const observer = new ResizeObserver(updateTrackHeight);
    observer.observe(stickyRef.current);
    window.addEventListener('resize', updateTrackHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateTrackHeight);
    };
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      if (!trackRef.current || !stickyRef.current) {
        ticking = false;
        return;
      }

      const trackRect = trackRef.current.getBoundingClientRect();
      const stickyHeight = stickyRef.current.offsetHeight;
      const stickyTop = 88;
      const trackStart = window.scrollY + trackRect.top;
      const trackEnd = trackStart + trackRef.current.offsetHeight;
      const scrollableDistance = Math.max(
        1,
        trackRef.current.offsetHeight - stickyHeight - stickyTop,
      );
      const currentScroll = window.scrollY - trackStart + stickyTop;
      const nextProgress = clamp(currentScroll / scrollableDistance);
      const sectionRect = sectionRef.current?.getBoundingClientRect();

      setSectionTop(Math.round(trackStart));
      setSectionBottom(Math.round(trackEnd));
      setIsStickyActive(window.scrollY + stickyTop >= trackStart && window.scrollY + stickyTop <= trackEnd - stickyHeight);

      setScrollProgress(nextProgress);

      if (sectionRect) {
        const sectionInView = sectionRect.bottom > stickyTop && sectionRect.top < window.innerHeight;
        if (!sectionInView) {
          setIsStickyActive(false);
        }
      }

      if (manualModuleId && manualAnchorProgress !== null) {
        if (Math.abs(nextProgress - manualAnchorProgress) > 0.04) {
          setManualModuleId(null);
          setManualAnchorProgress(null);
        }
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (ticking) {
        return;
      }

      ticking = true;
      window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [manualAnchorProgress, manualModuleId]);

  const scrollDrivenModuleId = useMemo(() => {
    const index = Math.min(ecosystemOrder.length - 1, Math.floor(scrollProgress * ecosystemOrder.length));
    return ecosystemOrder[index];
  }, [scrollProgress]);

  const activeModuleId = manualModuleId ?? scrollDrivenModuleId;
  const canSelect = scrollProgress > 0.16;

  const navItems = ecosystemOrder.map((id) => ecosystemLayersData[id]);

  return (
    <section
      ref={sectionRef}
      id="ecosystem-section"
      className="relative overflow-hidden border-t border-slate-200/80 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_34%,#f7fbff_100%)] text-slate-900 scroll-mt-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.04)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="pointer-events-none absolute left-1/2 top-16 h-[520px] w-[880px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.32)_0%,rgba(224,242,254,0.18)_44%,transparent_72%)] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8">
        <div className="pointer-events-none fixed bottom-4 right-4 z-[70] rounded-2xl border border-slate-200 bg-white/92 px-4 py-3 font-mono text-xs leading-6 text-slate-700 shadow-[0_20px_40px_-24px_rgba(15,23,42,0.35)] backdrop-blur-md">
          <div>{`sectionTop: ${sectionTop}`}</div>
          <div>{`sectionBottom: ${sectionBottom}`}</div>
          <div>{`currentProgress: ${scrollProgress.toFixed(3)}`}</div>
          <div>{`activeLayer: ${activeModuleId}`}</div>
          <div>{`isStickyActive: ${String(isStickyActive)}`}</div>
        </div>

        <div
          ref={trackRef}
          className="relative"
          style={{ height: trackHeight ? `${trackHeight}px` : '520vh' }}
        >
          <div
            ref={stickyRef}
            className="sticky top-[88px] min-h-[calc(100vh-88px)]"
          >
            <div className="mx-auto flex max-w-4xl justify-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 shadow-[0_18px_40px_-30px_rgba(30,41,59,0.24)] backdrop-blur-md">
                {navItems.map((item) => {
                  const isActive = activeModuleId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (!canSelect) {
                          return;
                        }
                        setManualModuleId(item.id);
                        setManualAnchorProgress(scrollProgress);
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? 'bg-[#0f1a33] text-white shadow-[0_10px_24px_-16px_rgba(15,26,51,0.8)]'
                          : 'text-slate-500 hover:bg-blue-50 hover:text-slate-900'
                      } ${canSelect ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <span className={`${isActive ? 'text-blue-200' : 'text-blue-400'}`}>{item.step}</span>
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-10">
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="text-3xl font-extrabold tracking-[-0.04em] text-slate-900 sm:text-4xl">
                  盈米 AI 生态图谱
                </h2>
                <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">
                  从底层协议到上层应用，构建连接金融数据、专业能力与智能体的全链路 AI 基础设施。
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-6">
                  <EcosystemArchitecture
                    activeModuleId={activeModuleId}
                    canSelect={canSelect}
                    scrollProgress={scrollProgress}
                    onSelectModule={(moduleId) => {
                      setManualModuleId(moduleId);
                      setManualAnchorProgress(scrollProgress);
                    }}
                  />
                </div>

                <div className="relative lg:col-span-6">
                  <EcosystemVerticalTakeover
                    activeModuleId={activeModuleId}
                    scrollProgress={scrollProgress}
                    isManualSelection={manualModuleId !== null}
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
