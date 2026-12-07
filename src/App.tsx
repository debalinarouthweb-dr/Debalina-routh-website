'use client';

import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion } from 'motion/react';
import { BookingCtaSection } from './components/BookingCtaSection';
import { ContactFormSection } from './components/ContactFormSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HistoryPage } from './components/HistoryPage';
import { LegalPage } from './components/LegalPage';
import { LocationsSection } from './components/LocationsSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import {
  getLegalDocumentByPath,
  type LegalRoutePath,
} from './data/legalDocuments';
import {
  CLINICAL_SERVICES,
  CLINIC_LOCATIONS,
  NAV_SECTIONS,
} from './data/practiceData';

const BALANCED_GLIDE_DURATION = 1.25;

function SectionReveal({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0.15, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App({
  initialPathname = '/',
}: {
  initialPathname?: string;
}) {
  const [pathname, setPathname] = useState<string>(initialPathname);

  useEffect(() => {
    setPathname(window.location.pathname);
  }, []);
  const [activeSection, setActiveSection] = useState<string>('profile');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    CLINICAL_SERVICES[0].id
  );
  const [selectedClinicId, setSelectedClinicId] = useState<string>(
    CLINIC_LOCATIONS[0].id
  );

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const clickLockRef = useRef<{ targetId: string; expiresAt: number } | null>(
    null
  );
  const pendingSectionRef = useRef<string | null>(null);

  const activeLegalDoc = getLegalDocumentByPath(pathname);
  const isHistoryPage = pathname === '/history';

  const openHistoryPage = useCallback(() => {
    window.history.pushState(null, '', '/history');
    setPathname('/history');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const backToHome = useCallback(() => {
    window.history.pushState(null, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Sync browser back/forward buttons with pathname state
  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Permanent Balanced Glide smooth scrolling (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: BALANCED_GLIDE_DURATION,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
      autoRaf: false,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Accurate scroll-spy on home page using live viewport rects + click-lock guard
  useEffect(() => {
    if (activeLegalDoc) {
      setActiveSection('');
      return;
    }

    const sectionIds = NAV_SECTIONS.map((s) => s.id);

    const updateActiveSection = () => {
      const lock = clickLockRef.current;
      if (lock) {
        if (performance.now() < lock.expiresAt) {
          setActiveSection(lock.targetId);
          return;
        }
        clickLockRef.current = null;
      }

      if (window.scrollY <= 48) {
        setActiveSection('profile');
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contact');
        return;
      }

      const headerHeight = window.innerWidth >= 1024 ? 72 : 64;
      const activationLine = headerHeight + 120;

      let current: string = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= activationLine) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const releaseClickLock = () => {
      if (clickLockRef.current) {
        clickLockRef.current = null;
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    window.addEventListener('wheel', releaseClickLock, { passive: true });
    window.addEventListener('touchstart', releaseClickLock, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      window.removeEventListener('wheel', releaseClickLock);
      window.removeEventListener('touchstart', releaseClickLock);
    };
  }, [activeLegalDoc]);

  const jumpInstantToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const performScrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'profile') {
      clickLockRef.current = {
        targetId: 'profile',
        expiresAt: performance.now() + BALANCED_GLIDE_DURATION * 1000 + 180,
      };
      setActiveSection('profile');
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: BALANCED_GLIDE_DURATION });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    const headerHeight = window.innerWidth >= 1024 ? 72 : 64;
    const targetY = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - headerHeight
    );

    clickLockRef.current = {
      targetId: sectionId,
      expiresAt: performance.now() + BALANCED_GLIDE_DURATION * 1000 + 200,
    };
    setActiveSection(sectionId);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, {
        duration: BALANCED_GLIDE_DURATION,
      });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  // After returning to home from a legal page, scroll cleanly to any requested section
  useEffect(() => {
    if (activeLegalDoc) return;
    const pending = pendingSectionRef.current;
    if (!pending) return;

    pendingSectionRef.current = null;
    const rafId = window.requestAnimationFrame(() => {
      performScrollToSection(pending);
      if (pending === 'contact') {
        window.setTimeout(() => {
          nameInputRef.current?.focus({ preventScroll: true });
        }, 650);
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [activeLegalDoc, performScrollToSection]);

  const navigateHome = useCallback(() => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setPathname('/');
      jumpInstantToTop();
      setActiveSection('profile');
      return;
    }
    performScrollToSection('profile');
  }, [jumpInstantToTop, performScrollToSection]);

  const handleOpenLegalPath = useCallback(
    (path: LegalRoutePath) => {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
        setPathname(path);
      }
      clickLockRef.current = null;
      jumpInstantToTop();
    },
    [jumpInstantToTop]
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (activeLegalDoc || isHistoryPage) {
        pendingSectionRef.current = sectionId;
        window.history.pushState({}, '', '/');
        setPathname('/');
        jumpInstantToTop();
        return;
      }
      performScrollToSection(sectionId);
    },
    [activeLegalDoc, isHistoryPage, jumpInstantToTop, performScrollToSection]
  );

  const scrollToContactForm = useCallback(() => {
    scrollToSection('contact');
    if (!activeLegalDoc && !isHistoryPage) {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 650);
    }
  }, [activeLegalDoc, isHistoryPage, scrollToSection]);

  const handleSelectService = useCallback(
    (serviceId: string) => {
      setSelectedServiceId(serviceId);
      scrollToContactForm();
    },
    [scrollToContactForm]
  );

  const handleBookAtClinic = useCallback(
    (clinicId: string) => {
      setSelectedClinicId(clinicId);
      scrollToContactForm();
    },
    [scrollToContactForm]
  );

  return (
    <div className="min-h-screen bg-[#F9FAF9] text-[#171C1A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#1E4740] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={isHistoryPage ? 'history' : activeSection}
        onNavigate={scrollToSection}
        onScrollTop={navigateHome}
        onBookClick={scrollToContactForm}
        onOpenHistory={openHistoryPage}
      />

      <main id="main-content">
        {isHistoryPage ? (
          <HistoryPage onBackHome={backToHome} />
        ) : activeLegalDoc ? (
          <LegalPage
            document={activeLegalDoc}
            onNavigateHome={navigateHome}
            onOpenLegalPath={handleOpenLegalPath}
          />
        ) : (
          <>
            {/* 1. Hero section with doctor's profile and CTA */}
            <HeroSection
              onBookClick={scrollToContactForm}
              onExploreServices={() => scrollToSection('services')}
            />

            {/* 2. Services and treatments */}
            <SectionReveal>
              <ServicesSection onSelectService={handleSelectService} />
            </SectionReveal>

            {/* 3. Grab-and-slide patient testimonials carousel */}
            <SectionReveal>
              <TestimonialsSection />
            </SectionReveal>

            {/* 4. Book appointment call-to-action band (not in navigation) */}
            <SectionReveal>
              <BookingCtaSection onBookAppointment={scrollToContactForm} />
            </SectionReveal>

            {/* 5. Separated Clinic Locations & Google Maps section */}
            <SectionReveal>
              <LocationsSection
                selectedClinicId={selectedClinicId}
                onSelectClinic={setSelectedClinicId}
                onBookAtClinic={handleBookAtClinic}
              />
            </SectionReveal>

            {/* 6. Separated Clinic-Aware Appointment & Contact Form directly under Locations */}
            <SectionReveal>
              <ContactFormSection
                selectedClinicId={selectedClinicId}
                onSelectClinic={setSelectedClinicId}
                selectedServiceId={selectedServiceId}
                onServiceChange={setSelectedServiceId}
                nameInputRef={nameInputRef}
              />
            </SectionReveal>
          </>
        )}
      </main>

      <Footer
        activeLegalPath={activeLegalDoc?.path ?? null}
        onOpenHistory={openHistoryPage}
        onNavigate={scrollToSection}
        onOpenLegalPath={handleOpenLegalPath}
      />

      {/* Circular floating WhatsApp button in bottom-right corner */}
      <WhatsAppButton />
    </div>
  );
}
