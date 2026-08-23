import React, { useState } from 'react';
import { globeMarkersData } from '../../data/ecosystemData';
import { platformStats } from '../../data/platformData';
// Rollback option: replace TowerCapabilityModel with ParticleGlobe from './ParticleGlobe'.
import { TowerCapabilityModel } from './TowerCapabilityModel';
import { ProductDetailCard } from './ProductDetailCard';

interface HeroSectionProps {
  onOpenConsole?: () => void;
  onExploreCapabilities?: () => void;
  onNavigateToEcosystem?: (layerId?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsole,
  onExploreCapabilities,
  onNavigateToEcosystem,
}) => {
  // Default selected marker is 'mcp' so the right-side card is stable on first load
  const [selectedMarkerId, setSelectedMarkerId] = useState<'mcp' | 'skills' | 'agents'>('mcp');

  const selectedMarker =
    globeMarkersData.find((m) => m.id === selectedMarkerId) || globeMarkersData[0];

  return (
    <section
      id="hero-section"
      className="relative pt-24 pb-16 md:pt-28 md:pb-20 overflow-hidden bg-white"
    >
      {/* Ambient subtle background grid & luminous gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:32px_32px] opacity-25 pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[700px] h-[550px] bg-gradient-to-tr from-blue-100/30 via-sky-100/25 to-slate-100/20 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ========================================================================= */}
        {/* ROW 1: TOP INFORMATION AREA (Full Width Editorial Platform Introduction) */}
        {/* ========================================================================= */}
        <div id="hero-row-1-editorial" className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Main Title (Exact wording, no extra marketing headlines) */}
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-900 leading-[1.2]">
            构建 AI 连接金融世界的基础设施
          </h1>

          {/* 3. Exact Introduction (Consistent font weight, no bold words, restrained blue-gray) */}
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-3xl">
            沉淀十余年买方投顾智慧与万只基金数据资产，通过标准化 MCP 数据协议、专家 Skills 引擎 与 智能体矩阵，赋能开发者与金融机构高效落地高可信 AI 财富管理应用。
          </p>

          {/* 4. Core Statistics (Image 2 Editorial Highlight Style) */}
          <div className="mt-10 sm:mt-12 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 lg:gap-16 justify-items-center">
            {platformStats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center text-center">
                <div className="relative inline-flex items-baseline justify-center px-1">
                  {/* Pale yellow / light beige highlight behind the lower part of the number */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0.5 sm:bottom-1 h-[42%] bg-[#FEF3D6] -z-0 pointer-events-none"
                  />
                  <span className="relative z-10 text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight text-[#0C1E36] leading-tight">
                    {stat.value}
                  </span>
                </div>
                <div className="text-sm sm:text-base font-normal text-[#506680] mt-2 sm:mt-2.5 tracking-normal">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ROW 2: INTERACTIVE CAPABILITY AREA (Left Globe ~55% + Right Detail Card ~42%) */}
        {/* ========================================================================= */}
        <div id="hero-row-2-interactive" className="mt-12 lg:mt-14 pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* LEFT (~55% width): Experimental Three-Layer AI Capability Tower */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[460px] lg:min-h-[540px]">
              {/* Soft atmospheric backlight for the experimental tower */}
              <div className="absolute w-[440px] h-[440px] rounded-full bg-gradient-to-tr from-sky-200/35 via-blue-200/40 to-indigo-100/30 blur-3xl pointer-events-none" />

              <div className="w-full flex items-center justify-center">
                <TowerCapabilityModel
                  selectedMarkerId={selectedMarkerId}
                  onSelectMarker={(id) => setSelectedMarkerId(id)}
                />
              </div>
            </div>

            {/* RIGHT (~45% width): Stable Aligned Product Introduction Card */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <ProductDetailCard
                marker={selectedMarker}
                allMarkers={globeMarkersData}
                onSelectMarker={(id) => setSelectedMarkerId(id)}
                onExploreLayer={(layerId) => onNavigateToEcosystem?.(layerId)}
                onOpenConsole={onOpenConsole}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
