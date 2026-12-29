import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/studio';

interface NavbarProps {
  activeSection: string;
  isCaseStudyOpen: boolean;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'development', label: 'Development' },
  { id: 'virtual-assistance', label: 'Virtual Assistance' },
  { id: 'discord-management', label: 'Discord' },
  { id: 'projects', label: 'Projects' },
];

export default function Navbar({
  activeSection,
  isCaseStudyOpen,
  onNavigateSection,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b ${
        scrolled || isCaseStudyOpen
          ? 'bg-[#0B0D0C]/95 border-[#F2EFE8]/12'
          : 'bg-[#0B0D0C]/80 border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-[17px] font-semibold tracking-tight text-[#F2EFE8] hover:text-[#84C09C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {PERSONAL_INFO.fullName}
        </button>

        {/* Zone 2: Clean single-line typography nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#A6ACA6]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = !isCaseStudyOpen && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-active={isActive}
                onClick={() => handleLinkClick(item.id)}
                className={`editorial-link whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive ? 'text-[#F2EFE8]' : 'hover:text-[#F2EFE8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-medium text-[#0B0D0C] bg-[#84C09C] hover:bg-[#9BD0B0] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F2EFE8] border border-[#F2EFE8]/15 rounded-sm hover:border-[#84C09C]/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#0E1210] border-t border-[#F2EFE8]/10 px-5 pt-4 pb-6 animate-fade-up"
        >
          <div className="flex flex-col divide-y divide-[#F2EFE8]/8">
            {NAV_ITEMS.map((item) => {
              const isActive = !isCaseStudyOpen && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex items-center justify-between py-3.5 text-left text-[15px] font-medium min-h-[44px] cursor-pointer transition-colors ${
                    isActive ? 'text-[#84C09C]' : 'text-[#F2EFE8] hover:text-[#84C09C]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-[11px] font-mono-tech text-[#84C09C]">Current</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-4 w-full py-3 text-center text-[14px] font-medium text-[#0B0D0C] bg-[#84C09C] hover:bg-[#9BD0B0] rounded-sm min-h-[44px] cursor-pointer transition-colors"
            >
              Contact
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
