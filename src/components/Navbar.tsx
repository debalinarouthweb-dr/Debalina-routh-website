import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_SECTIONS, PRACTICE_INFO } from '../data/practiceData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onBookClick: () => void;
}

export function Navbar({ activeSection, onNavigate, onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E7E4] bg-[#F9FAF9]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line brand wordmark with narrow-screen truncation guard */}
        <a
          href="#profile"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}
          className="font-display max-w-[calc(100vw-88px)] truncate text-[19px] font-medium tracking-tight text-[#171C1A] transition-colors duration-150 hover:text-[#1E4740] sm:max-w-none sm:text-[22px] whitespace-nowrap shrink-0"
        >
          {PRACTICE_INFO.doctorName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links (desktop lg+ to prevent tablet crowding) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#1E4740]'
                    : 'text-[#53605B] hover:text-[#171C1A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#1E4740] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + responsive menu button below lg */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#1E4740] px-4 py-2 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#163630] lg:px-5 whitespace-nowrap shrink-0"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#171C1A] transition-colors duration-150 hover:bg-[#ECEFEB] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet navigation drawer */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#E2E7E4] bg-[#F9FAF9] px-4 py-4 sm:px-6 lg:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1200px] flex-col">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[48px] items-center justify-between border-b border-[#E2E7E4]/70 text-[15px] font-medium transition-colors duration-150 ${
                    isActive ? 'text-[#1E4740]' : 'text-[#53605B] hover:text-[#171C1A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-normal text-[#1E4740]">Viewing</span>
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#1E4740] px-5 py-2.5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#163630] sm:hidden"
            >
              Book Appointment
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
