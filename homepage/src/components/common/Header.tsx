import React, { useEffect, useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenConsole?: () => void;
  onExploreCapabilities?: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenConsole: _onOpenConsole,
  onExploreCapabilities: _onExploreCapabilities,
  onNavigateSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: '首页', href: '#hero-section', isActive: true },
    { label: '盈米MCP', href: 'https://qieman.com/mcp/mcp-market', isActive: false },
    { label: '盈米Skills', href: 'https://qieman.com/mcp/video-list', isActive: false },
    { label: '盈米智能体', href: 'https://qieman.com/mcp/index#xiaogu-section', isActive: false },
    { label: '客户案例', href: 'https://qieman.com/mcp/customer-eg', isActive: false },
  ];

  const handleBrandClick = () => {
    setMobileMenuOpen(false);
    onNavigateSection?.('hero-section');
    const el = document.getElementById('hero-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/96 backdrop-blur-md border-b border-[#E8EDF3] shadow-[0_10px_30px_rgba(23,32,51,0.06)]'
          : 'bg-white/88 backdrop-blur-md border-b border-white/60'
      }`}
    >
      <div className="max-w-[1200px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        <div
          onClick={handleBrandClick}
          className="flex items-center gap-[10px] cursor-pointer group shrink-0 h-16"
        >
          <div className="w-9 h-9 flex items-center justify-center overflow-hidden">
            <div className="text-[#ff5a00] font-black italic text-[21px] leading-none tracking-[-0.08em]">
              AI
            </div>
          </div>

          <div className="flex items-center h-16">
            <span className="text-[20px] sm:text-[22px] font-semibold leading-none tracking-[-0.03em] text-[#172033] whitespace-nowrap">
              盈米AI开放平台
            </span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center self-stretch gap-8 xl:gap-10 ml-auto text-[15px] leading-none text-[#707887]">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              className={`inline-flex items-center justify-center self-center h-10 px-[14px] rounded-[7px] transition-colors border border-transparent whitespace-nowrap ${
                item.isActive
                  ? 'bg-[#FDE4D2] text-[#172033] font-bold'
                  : 'text-[#707887] hover:text-[#172033] hover:border-[#FB984F]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          id="nav-btn-primary"
          href="https://qieman.com/mcp/index"
          target="_blank"
          rel="noreferrer"
          className="hidden sm:inline-flex items-center justify-center shrink-0 self-center h-10 px-[18px] rounded-[5px] text-[14px] font-semibold leading-none text-[#172033] bg-[#FB984F] hover:bg-[#F88B3D] active:scale-[0.98] transition-all whitespace-nowrap"
        >
          开通服务
        </a>

        <button
          id="btn-mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-[#506278] hover:bg-[#FCF8F1] transition-colors cursor-pointer"
          aria-label="切换菜单"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 border-b border-[#E8EDF3] px-4 pt-3 pb-6 space-y-2 shadow-[0_18px_36px_rgba(23,32,51,0.08)]">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm flex items-center justify-between transition-colors ${
                item.isActive
                  ? 'bg-[#FDE4D2] text-[#172033] font-semibold'
                  : 'text-[#506278] hover:bg-[#FCF8F1] hover:text-[#172033]'
              }`}
            >
              <span>{item.label}</span>
              <ChevronRight className="w-4 h-4 text-[#94A1AD]" />
            </a>
          ))}

          <div className="pt-3 border-t border-[#E8EDF3] flex flex-col gap-2">
            <a
              href="https://qieman.com/mcp/index"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-xl text-sm font-semibold text-[#172033] bg-[#FB984F] hover:bg-[#F88B3D] text-center"
            >
              开通服务
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
