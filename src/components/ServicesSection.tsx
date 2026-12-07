'use client';

import {
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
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
  const [isDragging, setIsDragging] = useState(false);
  const [scrollEdges, setScrollEdges] = useState({
    left: false,
    right: false,
    overflowing: false,
  });

  const filterTrackRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef({
    isDown: false,
    hasDragged: false,
    startX: 0,
    startScrollLeft: 0,
  });
  const suppressClickRef = useRef(false);

  const visibleServices =
    activeCategory === 'all'
      ? CLINICAL_SERVICES
      : CLINICAL_SERVICES.filter(
          (service) => service.category === activeCategory
        );

  const syncScrollEdges = useCallback(() => {
    const track = filterTrackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const overflowing = maxScroll > 2;
    setScrollEdges({
      left: overflowing && track.scrollLeft > 2,
      right: overflowing && track.scrollLeft < maxScroll - 2,
      overflowing,
    });
  }, []);

  useEffect(() => {
    syncScrollEdges();
    const track = filterTrackRef.current;
    if (!track) return;

    const resizeObserver = new ResizeObserver(syncScrollEdges);
    resizeObserver.observe(track);
    window.addEventListener('resize', syncScrollEdges, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', syncScrollEdges);
    };
  }, [syncScrollEdges]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    // Let native touch swipe handle touch screens; enable grab-and-drag on mouse/pen
    if (event.pointerType === 'touch' || event.button !== 0) return;
    const track = filterTrackRef.current;
    if (!track) return;

    dragStateRef.current = {
      isDown: true,
      hasDragged: false,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
    };
    suppressClickRef.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown) return;
    const track = filterTrackRef.current;
    if (!track) return;

    const deltaX = event.clientX - dragStateRef.current.startX;
    if (!dragStateRef.current.hasDragged && Math.abs(deltaX) > 4) {
      dragStateRef.current.hasDragged = true;
      setIsDragging(true);
      if (!track.hasPointerCapture(event.pointerId)) {
        track.setPointerCapture(event.pointerId);
      }
    }

    if (dragStateRef.current.hasDragged) {
      event.preventDefault();
      track.scrollLeft = dragStateRef.current.startScrollLeft - deltaX * 1.15;
      syncScrollEdges();
    }
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown) return;
    const didDrag = dragStateRef.current.hasDragged;
    dragStateRef.current.isDown = false;
    dragStateRef.current.hasDragged = false;
    setIsDragging(false);

    const track = filterTrackRef.current;
    if (track && track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }

    if (didDrag) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 80);
    }
  };

  const handleTabClick = (
    categoryId: ServiceCategory,
    buttonEl: HTMLButtonElement
  ) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    setActiveCategory(categoryId);
    buttonEl.scrollIntoView({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    });
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[#E2E7E4] bg-[#F9FAF9]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        {/* Section header and responsive grab-and-drag category filter */}
        <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-xl shrink-0">
            <p className="text-[13px] font-medium text-[#1E4740]">
              Clinical Services
            </p>
            <h2
              id="services-heading"
              className="font-display mt-2.5 text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#171C1A] sm:mt-3"
            >
              Integrated psychiatric care tailored to adult life.
            </h2>
          </div>

          {/* Interactive grab-and-drag segmented filter bar */}
          <div className="relative min-w-0 w-full max-w-full lg:max-w-[540px] xl:max-w-none xl:w-auto">
            {/* Subtle edge fades indicating more options can be dragged into view */}
            {scrollEdges.left && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[1px] bottom-[1px] left-[1px] z-10 w-8 rounded-l-[5px] bg-gradient-to-r from-[#F2F4F2] via-[#F2F4F2]/85 to-transparent"
              />
            )}
            {scrollEdges.right && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[1px] right-[1px] bottom-[1px] z-10 w-10 rounded-r-[5px] bg-gradient-to-l from-[#F2F4F2] via-[#F2F4F2]/85 to-transparent"
              />
            )}

            <div
              ref={filterTrackRef}
              onScroll={syncScrollEdges}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              data-lenis-prevent
              className={`w-full overflow-x-auto rounded-md border border-[#E2E7E4] bg-[#F2F4F2] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x ${
                isDragging
                  ? 'cursor-grabbing select-none'
                  : scrollEdges.overflowing
                    ? 'cursor-grab select-none'
                    : ''
              }`}
            >
              <div
                role="tablist"
                aria-label="Filter clinical services by specialty"
                className="inline-flex min-w-max items-center gap-1"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const isSelected = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      draggable={false}
                      onClick={(e) =>
                        handleTabClick(category.id, e.currentTarget)
                      }
                      className={`min-h-[40px] rounded-[4px] px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isDragging ? 'cursor-grabbing' : ''
                      } ${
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
          </div>
        </div>

        {/* Asymmetric editorial services grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2 lg:grid-cols-12">
          {visibleServices.map((service) => {
            const isFeatured = activeCategory === 'all' && service.featured;
            return (
              <article
                key={service.id}
                className={`flex min-w-0 flex-col justify-between rounded-sm border border-[#E2E7E4] bg-[#FFFFFF] p-5 transition-colors duration-150 hover:border-[#B9C7C1] sm:p-7 lg:p-8 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div>
                  {/* Quiet unboxed metadata line */}
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12px] text-[#6E7B76] sm:text-[12.5px]">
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

                  <h3 className="font-display mt-3.5 text-[23px] font-medium leading-snug text-[#171C1A] sm:mt-4 sm:text-[26px]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#53605B] sm:mt-3 sm:text-[14.5px]">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E2E7E4]/80 pt-4 text-[13px] leading-relaxed text-[#3F4B46] sm:mt-6 sm:pt-5 sm:text-[13.5px]">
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

                <div className="mt-6 pt-1 sm:mt-7 sm:pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 text-left text-[13.5px] font-medium text-[#1E4740] transition-colors duration-150 hover:text-[#163630]"
                  >
                    <span>Request consultation for this service</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
