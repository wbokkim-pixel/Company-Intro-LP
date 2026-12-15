import React, { useEffect, useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { YangwooLogo } from './YangwooLogo';

interface HeaderProps {
  onOpenBrochure: () => void;
  onNavigateContact: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: '회사소개' },
  { id: 'business', label: '사업분야' },
  { id: 'portfolio', label: '주요실적' },
  { id: 'technology', label: '기술·품질' },
  { id: 'news', label: '공지·뉴스' },
  { id: 'contact', label: '오시는길·문의' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenBrochure, onNavigateContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 120;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isLightHeader = scrolled || mobileOpen;

  return (
    <header
      className={`no-print fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isLightHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_2px_rgba(11,31,58,0.04)]'
          : 'bg-[#0B1F3A]/80 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand CI */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="양우종합건설 홈으로 이동"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] rounded-sm shrink-0"
        >
          <YangwooLogo variant={isLightHeader ? 'dark' : 'light'} compact />
        </a>

        {/* Zone 2: Clean Single-Line Section Navigation */}
        <nav aria-label="주요 섹션 이동" className="hidden xl:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] rounded-sm ${
                  isLightHeader
                    ? isActive
                      ? 'text-[#0B1F3A] font-semibold'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                    : isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#C59B27]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Brochure PDF & Consultation CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenBrochure}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium rounded-md border whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] ${
              isLightHeader
                ? 'border-slate-300 text-[#0B1F3A] bg-white hover:bg-slate-50 hover:border-slate-400'
                : 'border-white/30 text-white bg-white/10 hover:bg-white/20'
            }`}
          >
            <FileDown className="w-3.5 h-3.5 shrink-0" />
            <span>회사소개서 PDF</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateContact();
            }}
            className={`hidden sm:inline-flex items-center px-4 py-2 text-[13px] font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] ${
              isLightHeader
                ? 'bg-[#0B1F3A] text-white hover:bg-[#132F57]'
                : 'bg-[#C59B27] text-[#0B1F3A] hover:bg-[#DFB94D]'
            }`}
          >
            상담 문의
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            className={`xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] ${
              isLightHeader
                ? 'text-[#0B1F3A] hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 shadow-lg">
          <nav aria-label="모바일 메뉴" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`flex items-center justify-between px-3 py-3 text-[15px] rounded-md transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-[#0B1F3A] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0B1F3A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-4 h-0.5 bg-[#C59B27]" aria-hidden="true" />}
                </a>
              );
            })}

            <div className="grid grid-cols-2 gap-2.5 pt-3 mt-2 border-t border-slate-200 sm:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBrochure();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-3 text-[13px] font-medium text-[#0B1F3A] border border-slate-300 rounded-md bg-white hover:bg-slate-50 cursor-pointer"
              >
                <FileDown className="w-4 h-4 shrink-0" />
                <span>회사소개서 PDF</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateContact();
                }}
                className="inline-flex items-center justify-center px-3 py-3 text-[13px] font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#132F57] cursor-pointer"
              >
                상담 문의
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
