import { useCallback, useEffect, useRef, useState } from 'react';
import { BookingCtaSection } from './components/BookingCtaSection';
import { ContactFormSection } from './components/ContactFormSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationsSection } from './components/LocationsSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import {
  CLINICAL_SERVICES,
  CLINIC_LOCATIONS,
  NAV_SECTIONS,
} from './data/practiceData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('profile');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    CLINICAL_SERVICES[0].id
  );
  const [selectedClinicId, setSelectedClinicId] = useState<string>(
    CLINIC_LOCATIONS[0].id
  );
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  // Highlight active navigation link based on scroll position
  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollMarker = window.scrollY + 150;
      let current: string = sectionIds[0];

      for (const el of elements) {
        if (el.offsetTop <= scrollMarker) {
          current = el.id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = 'contact';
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

  const scrollToContactForm = useCallback(() => {
    scrollToSection('contact');
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  }, [scrollToSection]);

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
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onBookClick={scrollToContactForm}
      />

      <main id="main-content">
        {/* 1. Hero section with doctor's profile and CTA */}
        <HeroSection
          onBookClick={scrollToContactForm}
          onExploreServices={() => scrollToSection('services')}
        />

        {/* 2. Services and treatments */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 3. Grab-and-slide patient testimonials carousel */}
        <TestimonialsSection />

        {/* 4. Book appointment call-to-action band (not in navigation) */}
        <BookingCtaSection onBookAppointment={scrollToContactForm} />

        {/* 5. Separated Clinic Locations & Google Maps section */}
        <LocationsSection
          selectedClinicId={selectedClinicId}
          onSelectClinic={setSelectedClinicId}
          onBookAtClinic={handleBookAtClinic}
        />

        {/* 6. Separated Clinic-Aware Appointment & Contact Form directly under Locations */}
        <ContactFormSection
          selectedClinicId={selectedClinicId}
          onSelectClinic={setSelectedClinicId}
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer onNavigate={scrollToSection} />

      {/* 7. Circular floating WhatsApp button in bottom-right corner */}
      <WhatsAppButton />
    </div>
  );
}
