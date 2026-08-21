import React, { useState } from 'react';
import { Header } from './components/common/Header';
import { HeroSection } from './components/hero/HeroSection';
import { EcosystemSection } from './components/ecosystem/EcosystemSection';
import { MilestonesSection } from './components/milestones/MilestonesSection';
import { Footer } from './components/common/Footer';
import { ConsoleModal, CapabilityModal } from './components/common/InteractiveModals';

export function App() {
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [capabilityOpen, setCapabilityOpen] = useState(false);

  const handleOpenConsole = () => {
    setConsoleOpen(true);
  };

  const handleOpenCapabilities = () => {
    setCapabilityOpen(true);
  };

  const handleNavigateToEcosystem = () => {
    const el = document.getElementById('ecosystem-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* Top Fixed Header */}
      <Header
        onOpenConsole={handleOpenConsole}
        onExploreCapabilities={handleOpenCapabilities}
      />

      {/* Main Page Content */}
      <main className="relative">
        {/* Section 1: Hero Section (Particle Globe + Active Detail Card + Statistics Bar) */}
        <HeroSection
          onOpenConsole={handleOpenConsole}
          onExploreCapabilities={handleOpenCapabilities}
          onNavigateToEcosystem={handleNavigateToEcosystem}
        />

        {/* Section 2: 盈米 AI 生态图谱 (Light Background Antimetal 3D Card Architecture Stack + Detail Card) */}
        <EcosystemSection onOpenConsole={handleOpenConsole} />

        {/* Section 3: Key Milestones & Dynamics Timeline */}
        <MilestonesSection />
      </main>

      {/* Enterprise Dark Modern Footer */}
      <Footer />

      {/* Interactive Console Modal */}
      <ConsoleModal
        isOpen={consoleOpen}
        onClose={() => setConsoleOpen(false)}
      />

      {/* Capability Application Modal */}
      <CapabilityModal
        isOpen={capabilityOpen}
        onClose={() => setCapabilityOpen(false)}
      />
    </div>
  );
}

export default App;
