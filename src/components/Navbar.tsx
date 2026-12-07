'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { NAV_SECTIONS, PRACTICE_INFO } from '../data/practiceData';
import { getBookingHistory } from '../utils/bookingHistory';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onScrollTop: () => void;
  onBookClick: () => void;
  onOpenHistory: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onScrollTop,
  onBookClick,
  onOpenHistory,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasHistory, setHasHistory] = useState(false);

  useEffect(() => {
    const sync = () => setHasHistory(getBookingHistory().length > 0);
    sync();
    window.addEventListener('booking-history-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('booking-history-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E2E7E4] bg-[#F9FAF9]/94 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:gap-8 lg:px-8">
        {/* Zone 1: Brand wordmark with silky left-to-right underline hover */}
        <a
          href="#profile"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onScrollTop();
          }}
          className="group relative font-display max-w-[calc(100vw-88px)] truncate py-1 text-[19px] font-medium tracking-tight text-[#171C1A] transition-colors duration-300 ease-out hover:text-[#1E4740] sm:max-w-none sm:text-[22px] whitespace-nowrap shrink-0"
        >
          <span>{PRACTICE_INFO.doctorName}</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1E4740] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />
        </a>

        {/* Zone 2: 5 top navigation links with smooth underline only (no background fill) */}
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
                className={`group relative inline-flex items-center justify-center py-2 text-[14px] transition-colors duration-300 ease-out whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'font-semibold text-[#1E4740]'
                    : 'font-medium text-[#53605B] hover:text-[#1E4740]'
                }`}
              >
                <span className="relative z-10">{item.label}</span>

                {/* Smoothly gliding active underline */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    aria-hidden="true"
                    transition={{
                      duration: 0.38,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[2px] rounded-full bg-[#1E4740]"
                  />
                )}

                {/* Silky smooth left-to-right hover underline on inactive links */}
                {!isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[2px] origin-left scale-x-0 rounded-full bg-[#1E4740]/75 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                )}
              </a>
            );
          })}
          {hasHistory && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenHistory();
              }}
              className={`group relative inline-flex items-center justify-center py-2 text-[14px] transition-colors duration-300 ease-out whitespace-nowrap shrink-0 ${
                activeSection === 'history'
                  ? 'font-semibold text-[#1E4740]'
                  : 'font-medium text-[#53605B] hover:text-[#1E4740]'
              }`}
            >
              <span className="relative z-10">History</span>
              {activeSection === 'history' && (
                <motion.span
                  layoutId="nav-active-underline"
                  aria-hidden="true"
                  transition={{
                    duration: 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-x-0 bottom-0.5 h-[2px] rounded-full bg-[#1E4740]"
                />
              )}
            </button>
          )}
        </nav>

        {/* Zone 3: Primary CTA button with refined lift & sheen hover */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="group relative hidden sm:inline-flex min-h-[40px] items-center justify-center overflow-hidden rounded-md bg-[#1E4740] px-4 py-2 text-[13px] font-medium text-white shadow-none transition-all duration-250 ease-out hover:-translate-y-[1px] hover:bg-[#163630] hover:shadow-[0_8px_20px_-6px_rgba(30,71,64,0.42)] active:translate-y-0 lg:px-5 whitespace-nowrap shrink-0"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
            />
            <span className="relative z-10">Book Appointment</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#171C1A] transition-colors duration-150 hover:text-[#1E4740] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Thin scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#1E4740]"
      />
      </header>

      {/* Mobile & Tablet navigation drawer (outside header so fixed backdrop covers full viewport) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 top-16 z-30 bg-black/30 backdrop-blur-[1px] lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
              className="fixed inset-x-0 top-16 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#E2E7E4] bg-[#F9FAF9] px-4 py-4 shadow-lg sm:px-6 lg:hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="mx-auto flex max-w-[1200px] flex-col"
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
                      className={`flex min-h-[48px] items-center justify-between border-b border-[#E2E7E4]/70 text-[15px] transition-colors duration-200 hover:text-[#1E4740] ${
                        isActive
                          ? 'font-semibold text-[#1E4740]'
                          : 'font-medium text-[#53605B]'
                      }`}
                    >
                      <span
                        className={`relative py-1 ${
                          isActive ? 'border-b-2 border-[#1E4740]' : ''
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                  );
                })}
                {hasHistory && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenHistory();
                    }}
                    className={`flex min-h-[48px] items-center justify-between border-b border-[#E2E7E4]/70 text-left text-[15px] transition-colors duration-200 hover:text-[#1E4740] ${
                      activeSection === 'history'
                        ? 'font-semibold text-[#1E4740]'
                        : 'font-medium text-[#53605B]'
                    }`}
                  >
                    <span
                      className={`relative py-1 ${
                        activeSection === 'history'
                          ? 'border-b-2 border-[#1E4740]'
                          : ''
                      }`}
                    >
                      History
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCtaClick}
                  className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#1E4740] px-5 py-2.5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#163630] sm:hidden"
                >
                  Book Appointment
                </button>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
