import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CLINICAL_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from '../data/practiceData';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    activeCategory === 'all'
      ? CLINICAL_SERVICES
      : CLINICAL_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[#E2E7E4] bg-[#F9FAF9]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-28">
        {/* Section header and interactive category filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#1E4740]">
              Clinical Services
            </p>
            <h2
              id="services-heading"
              className="font-display mt-3 text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#171C1A]"
            >
              Integrated psychiatric care tailored to adult life.
            </h2>
          </div>

          {/* Interactive segmented filter bar (functional buttons) */}
          <div
            role="tablist"
            aria-label="Filter clinical services by specialty"
            className="inline-flex flex-wrap items-center gap-1 rounded-md border border-[#E2E7E4] bg-[#F2F4F2] p-1"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[38px] rounded-[4px] px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#FFFFFF] text-[#171C1A] shadow-[0_1px_2px_rgba(23,28,26,0.06)]'
                      : 'text-[#53605B] hover:text-[#171C1A]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial services grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {visibleServices.map((service) => {
            const isFeatured = activeCategory === 'all' && service.featured;
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-sm border border-[#E2E7E4] bg-[#FFFFFF] p-7 transition-colors duration-150 hover:border-[#B9C7C1] lg:p-8 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div>
                  {/* Quiet unboxed metadata line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#6E7B76]">
                    <span className="tabular-nums font-medium text-[#1E4740]">
                      {service.number} {service.categoryLabel}
                    </span>
                    <span className="tabular-nums">
                      {service.duration}
                      <span className="mx-2 text-[#C2CBC7]" aria-hidden="true">
                        ·
                      </span>
                      {service.modality}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-[26px] font-medium leading-snug text-[#171C1A]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[#53605B]">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E2E7E4]/80 pt-5 text-[13.5px] leading-relaxed text-[#3F4B46]">
                    {service.details.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-[1px] w-3 shrink-0 bg-[#1E4740]/60"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="group inline-flex min-h-[40px] items-center gap-1.5 text-[13.5px] font-medium text-[#1E4740] transition-colors duration-150 hover:text-[#163630] whitespace-nowrap"
                  >
                    <span>Request consultation for this service</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
