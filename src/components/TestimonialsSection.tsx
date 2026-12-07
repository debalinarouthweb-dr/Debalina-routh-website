'use client';

import { type PointerEvent, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  PATIENT_TESTIMONIALS,
  PRACTICE_IMAGES,
} from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    startScrollLeft: number;
  }>({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalSlides = PATIENT_TESTIMONIALS.length;

  const getStepWidth = () => {
    const track = trackRef.current;
    if (!track) return 420;
    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return 420;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || '24') || 24;
    return firstCard.offsetWidth + gap;
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const step = getStepWidth();
    const index = Math.round(track.scrollLeft / step);
    const clamped = Math.max(0, Math.min(totalSlides - 1, index));
    setActiveIndex(clamped);
  };

  const scrollToSlide = (targetIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(totalSlides - 1, targetIndex));
    const step = getStepWidth();
    track.scrollTo({
      left: clamped * step,
      behavior: 'smooth',
    });
    setActiveIndex(clamped);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    // Let native touch scrolling work naturally on touch screens; enable grab-drag on mouse/pen
    if (event.pointerType === 'touch') return;
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      isDown: true,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
    track.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown) return;
    const track = trackRef.current;
    if (!track) return;
    event.preventDefault();
    const deltaX = event.clientX - dragStateRef.current.startX;
    track.scrollLeft = dragStateRef.current.startScrollLeft - deltaX * 1.15;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown) return;
    dragStateRef.current.isDown = false;
    setIsDragging(false);
    const track = trackRef.current;
    if (track && track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
    // Snap smoothly to nearest review after drag release
    if (track) {
      const step = getStepWidth();
      const nearest = Math.round(track.scrollLeft / step);
      const clamped = Math.max(0, Math.min(totalSlides - 1, nearest));
      track.scrollTo({ left: clamped * step, behavior: 'smooth' });
      setActiveIndex(clamped);
    }
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-[#E2E7E4] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        {/* Header with slide controls and counter */}
        <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#1E4740]">
              Patient Reflections
            </p>
            <h2
              id="testimonials-heading"
              className="font-display mt-2.5 text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#171C1A] sm:mt-3"
            >
              Experiences shared by patients in our care.
            </h2>
            <p className="mt-2.5 text-[13.5px] text-[#53605B] sm:mt-3 sm:text-[14px]">
              Grab and slide to read reflections · Identifying details abbreviated
              for confidentiality.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-start shrink-0">
            <span className="text-[13px] font-medium text-[#53605B] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(totalSlides).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E2E7E4] bg-[#FFFFFF] text-[#171C1A] transition-colors duration-150 hover:border-[#1E4740] hover:text-[#1E4740] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === totalSlides - 1}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E2E7E4] bg-[#FFFFFF] text-[#171C1A] transition-colors duration-150 hover:border-[#1E4740] hover:text-[#1E4740] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Grab-and-slide interactive horizontal carousel */}
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Patient testimonials"
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={`mt-9 flex gap-4 overflow-x-auto pb-4 sm:mt-12 sm:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging
              ? 'cursor-grabbing select-none snap-none'
              : 'cursor-grab snap-x snap-mandatory'
          }`}
        >
          {PATIENT_TESTIMONIALS.map((review) => (
            <figure
              key={review.id}
              className="flex w-[88%] shrink-0 snap-start flex-col justify-between rounded-sm border border-[#E2E7E4] bg-[#F9FAF9] p-5 sm:w-[74%] sm:p-7 md:w-[58%] lg:w-[46%] lg:p-9 xl:w-[44%]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#6E7B76] sm:text-[12.5px]">
                  <span className="font-medium text-[#1E4740]">
                    {review.careFocus}
                  </span>
                  <span className="tabular-nums">{review.duration}</span>
                </div>

                <blockquote className="font-display mt-4 text-[19px] leading-[1.48] font-normal text-[#171C1A] sm:mt-5 sm:text-[21px] lg:text-[22px]">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-[#E2E7E4] pt-4 sm:mt-8 sm:pt-5">
                <span className="block text-[14px] font-semibold text-[#171C1A]">
                  {review.author}
                </span>
                <span className="mt-0.5 block text-[12.5px] text-[#53605B] sm:text-[13px]">
                  {review.context}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Clean clickable horizontal progress segments */}
        <div
          className="mt-4 flex items-center gap-2 sm:mt-6"
          aria-label="Select testimonial slide"
        >
          {PATIENT_TESTIMONIALS.map((review, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={review.id}
                type="button"
                onClick={() => scrollToSlide(index)}
                aria-label={`View testimonial ${index + 1} of ${totalSlides}`}
                aria-current={isActive ? 'true' : undefined}
                className="group flex h-9 flex-1 max-w-[64px] items-center"
              >
                <span
                  className={`block h-[2px] w-full transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#1E4740]'
                      : 'bg-[#DCE2DF] group-hover:bg-[#9FB1AA]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Calm architectural visual pause */}
        <figure className="mt-10 sm:mt-14">
          <ResilientImage
            src={PRACTICE_IMAGES.waitingLounge}
            alt="Quiet travertine and oak private waiting lounge with soft natural courtyard light"
            fallbackTitle="Private Practice Sanctuary"
            fallbackSubtitle="Calm, sound-insulated suites across West Bengal"
            className="aspect-[16/10] max-h-[260px] w-full rounded-sm border border-[#E2E7E4] sm:aspect-[16/9] sm:max-h-[340px] lg:max-h-[380px]"
          />
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#6E7B76]">
            <span>Sound-insulated private suites designed for discretion and calm</span>
            <span>Salt Lake · Park Street · Ballygunge, West Bengal</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
