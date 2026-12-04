import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ApproachSection } from './components/ApproachSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { CLINICAL_SERVICES, NAV_SECTIONS } from './data/practiceData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    CLINICAL_SERVICES[0].id
  );

  // Highlight active navigation link based on scroll position
  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140;
      if (window.scrollY < 260) {
        setActiveSection('');
        return;
      }

      let current = sectionIds[0];
      for (const el of elements) {
        if (el.offsetTop <= scrollMarker) {
          current = el.id as (typeof sectionIds)[number];
        }
      }

      // If scrolled near the bottom of the page, highlight Appointments
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = 'appointments';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceId: string) => {
      setSelectedServiceId(serviceId);
      scrollToSection('appointments');
    },
    [scrollToSection]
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
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onBookClick={() => scrollToSection('appointments')}
      />

      <main id="main-content">
        <HeroSection
          onBookClick={() => scrollToSection('appointments')}
          onExploreServices={() => scrollToSection('services')}
        />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ApproachSection />
        <LocationSection />
        <AppointmentSection
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
