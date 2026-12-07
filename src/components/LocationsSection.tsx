'use client';

import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  ArrowDown,
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  CLINIC_LOCATIONS,
  type ClinicLocation,
} from '../data/practiceData';
import dynamic from 'next/dynamic';

const LeafletMultiClinicMap = dynamic(
  () =>
    import('./LeafletMultiClinicMap').then((mod) => mod.LeafletMultiClinicMap),
  { ssr: false }
);

interface LocationsSectionProps {
  selectedClinicId: string;
  onSelectClinic: (clinicId: string) => void;
  onBookAtClinic: (clinicId: string) => void;
}

type MapLayerType = 'roadmap' | 'hybrid';

const MAP_DEFAULT_CENTER = { lat: 12.948, lng: 77.618 };

function ClinicMarkerItem({
  clinic,
  isSelected,
  onSelect,
}: {
  clinic: ClinicLocation;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={clinic.coordinates}
        title={clinic.name}
        zIndex={isSelected ? 20 : 10}
        onClick={onSelect}
      >
        <Pin
          background={isSelected ? '#1E4740' : '#5F716B'}
          borderColor={isSelected ? '#132F2A' : '#3C4B46'}
          glyphColor="#FFFFFF"
          scale={isSelected ? 1.25 : 0.98}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={260} headerDisabled={false}>
          <div className="p-0.5 text-[#171C1A]">
            <p className="font-display text-[18px] font-semibold leading-tight text-[#171C1A]">
              {clinic.name}
            </p>
            <p className="mt-1 text-[12px] leading-snug text-[#53605B]">
              {clinic.addressLine1}
              <br />
              {clinic.addressLine2}
            </p>
            <p className="mt-1.5 text-[12px] font-medium text-[#1E4740] tabular-nums">
              {clinic.scheduleSummary}
            </p>
            <a
              href={clinic.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-[#171C1A] underline underline-offset-2 hover:text-[#1E4740]"
            >
              <span>Open Directions</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MultiClinicMapCanvas({
  selectedClinicId,
  onSelectClinic,
  mapTypeId,
  onToggleMapType,
}: {
  selectedClinicId: string;
  onSelectClinic: (clinicId: string) => void;
  mapTypeId: MapLayerType;
  onToggleMapType: (layer: MapLayerType) => void;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    const clinic = CLINIC_LOCATIONS.find((c) => c.id === selectedClinicId);
    if (!clinic) return;
    map.panTo(clinic.coordinates);
    map.setZoom(14);
  }, [map, selectedClinicId]);

  const handleShowAllClinics = () => {
    if (!map) return;
    const lats = CLINIC_LOCATIONS.map((c) => c.coordinates.lat);
    const lngs = CLINIC_LOCATIONS.map((c) => c.coordinates.lng);
    map.fitBounds(
      {
        north: Math.max(...lats),
        south: Math.min(...lats),
        east: Math.max(...lngs),
        west: Math.min(...lngs),
      },
      72
    );
  };

  return (
    <>
      {CLINIC_LOCATIONS.map((clinic) => (
        <ClinicMarkerItem
          key={clinic.id}
          clinic={clinic}
          isSelected={clinic.id === selectedClinicId}
          onSelect={() => onSelectClinic(clinic.id)}
        />
      ))}

      <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-md border border-[#E2E7E4] bg-[#FFFFFF]/95 p-1 shadow-sm backdrop-blur-sm">
          <button
            type="button"
            onClick={() => onToggleMapType('roadmap')}
            className={`min-h-[34px] rounded-[4px] px-3 text-[12px] font-medium transition-colors duration-150 whitespace-nowrap ${
              mapTypeId === 'roadmap'
                ? 'bg-[#1E4740] text-white'
                : 'text-[#53605B] hover:text-[#171C1A]'
            }`}
          >
            Map
          </button>
          <button
            type="button"
            onClick={() => onToggleMapType('hybrid')}
            className={`min-h-[34px] rounded-[4px] px-3 text-[12px] font-medium transition-colors duration-150 whitespace-nowrap ${
              mapTypeId === 'hybrid'
                ? 'bg-[#1E4740] text-white'
                : 'text-[#53605B] hover:text-[#171C1A]'
            }`}
          >
            Satellite
          </button>
        </div>

        <button
          type="button"
          onClick={handleShowAllClinics}
          className="pointer-events-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#E2E7E4] bg-[#FFFFFF]/95 px-3.5 text-[12px] font-medium text-[#171C1A] shadow-sm backdrop-blur-sm transition-colors duration-150 hover:border-[#1E4740] hover:text-[#1E4740] whitespace-nowrap"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View All 3 Clinics</span>
        </button>
      </div>
    </>
  );
}

function MultiClinicVectorFallback({
  selectedClinic,
  onSelectClinic,
}: {
  selectedClinic: ClinicLocation;
  onSelectClinic: (clinicId: string) => void;
}) {
  return (
    <div className="relative flex h-full min-h-[380px] w-full flex-col justify-between overflow-hidden bg-[#EEF2EF] sm:min-h-[440px] lg:min-h-[520px]">
      {/* Architectural Bengaluru city schematic showing Ulsoor Lake, Lalbagh & 3 clinic areas */}
      <svg
        viewBox="0 0 800 540"
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="800" height="540" fill="#EFF3F0" />

        {/* Ulsoor Lake */}
        <path
          d="M415 110 Q465 92 505 128 Q518 162 475 182 Q425 186 408 152 Z"
          fill="#D5E3DF"
        />
        <text
          x="426"
          y="148"
          fill="#4F6962"
          fontSize="10"
          letterSpacing="1.4"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          ULSOOR LAKE
        </text>

        {/* Lalbagh Botanical Garden */}
        <rect x="195" y="250" width="118" height="72" rx="18" fill="#DCE8E1" />
        <text
          x="220"
          y="290"
          fill="#4F6962"
          fontSize="10"
          letterSpacing="1.4"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          LALBAGH
        </text>

        {/* Cubbon Park */}
        <rect x="235" y="132" width="96" height="58" rx="14" fill="#DCE8E1" />

        {/* Major Bengaluru arterial corridors */}
        <path
          d="M60 165 L340 175 L575 162 L760 148"
          stroke="#FFFFFF"
          strokeWidth="8"
          fill="none"
        />
        <path
          d="M575 55 L575 490"
          stroke="#FFFFFF"
          strokeWidth="7"
          fill="none"
        />
        <path
          d="M500 220 L500 495"
          stroke="#FFFFFF"
          strokeWidth="7"
          fill="none"
        />
        <path
          d="M224 190 L224 505"
          stroke="#FFFFFF"
          strokeWidth="6"
          fill="none"
        />
        <path
          d="M80 390 L380 385 L680 355 L780 340"
          stroke="#FFFFFF"
          strokeWidth="7"
          fill="none"
        />
        <path
          d="M340 175 L495 360 L660 510"
          stroke="#FFFFFF"
          strokeWidth="6"
          fill="none"
        />

        {/* Neighborhood labels */}
        <g
          fill="#697873"
          fontSize="11"
          fontWeight="600"
          letterSpacing="1.6"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          <text x="548" y="102">SALT LAKE · SECTOR I</text>
          <text x="455" y="425">PARK STREET · CENTRAL</text>
          <text x="120" y="468">BALLYGUNGE · SOUTH</text>
        </g>
      </svg>

      {/* Interactive clickable pins for all 3 Bengaluru clinics */}
      <div className="relative z-10 min-h-[240px] flex-1 sm:min-h-[280px]">
        {CLINIC_LOCATIONS.map((clinic) => {
          const isSelected = clinic.id === selectedClinic.id;
          return (
            <button
              key={clinic.id}
              type="button"
              onClick={() => onSelectClinic(clinic.id)}
              aria-pressed={isSelected}
              style={{
                left: `${clinic.fallbackPos.xPct}%`,
                top: `${clinic.fallbackPos.yPct}%`,
              }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus-visible:outline-none"
            >
              <span
                className={`mb-1 rounded-sm border px-2 py-0.5 text-[10.5px] font-medium shadow-sm transition-colors duration-150 sm:mb-1.5 sm:px-2.5 sm:py-1 sm:text-[11.5px] whitespace-nowrap ${
                  isSelected
                    ? 'border-[#1E4740] bg-[#1E4740] text-white'
                    : 'border-[#D5DDD9] bg-[#FFFFFF]/95 text-[#171C1A] group-hover:border-[#1E4740]'
                }`}
              >
                {clinic.shortName}
              </span>
              <span
                className={`flex items-center justify-center rounded-full border-2 border-white shadow-md transition-transform duration-150 ${
                  isSelected
                    ? 'h-10 w-10 scale-105 bg-[#1E4740] text-white sm:h-11 sm:w-11'
                    : 'h-8 w-8 bg-[#5D706A] text-white group-hover:scale-105 sm:h-9 sm:w-9'
                }`}
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected clinic floating detail bar */}
      <div className="relative z-10 m-3 rounded-sm border border-[#E2E7E4] bg-[#FFFFFF]/96 p-3.5 shadow-sm backdrop-blur-sm sm:m-4 sm:p-4">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:flex-wrap">
          <div className="min-w-0">
            <p className="font-display text-[19px] font-medium leading-tight text-[#171C1A] sm:text-[20px]">
              {selectedClinic.name}
            </p>
            <p className="mt-1 text-[12.5px] text-[#53605B] sm:text-[13px]">
              {selectedClinic.addressLine1}, {selectedClinic.addressLine2}
            </p>
            <p className="mt-1 text-[12px] font-medium text-[#1E4740] tabular-nums sm:text-[12.5px]">
              Open {selectedClinic.openDaysLabel} · {selectedClinic.openingHoursLabel}
            </p>
          </div>
          <a
            href={selectedClinic.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-[#1E4740] px-3.5 py-1.5 text-[12.5px] font-medium text-[#1E4740] transition-colors hover:bg-[#1E4740] hover:text-white sm:w-auto whitespace-nowrap shrink-0"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function LocationsSection({
  selectedClinicId,
  onSelectClinic,
  onBookAtClinic,
}: LocationsSectionProps) {
  const selectedClinic =
    CLINIC_LOCATIONS.find((c) => c.id === selectedClinicId) ??
    CLINIC_LOCATIONS[0];

  const apiKey = (
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string | undefined
  )?.trim();
  const hasValidApiKey =
    Boolean(apiKey) && apiKey !== 'MY_GOOGLE_MAPS_API_KEY';

  const [mapTypeId, setMapTypeId] = useState<MapLayerType>('roadmap');
  const [mapAuthFailed, setMapAuthFailed] = useState(false);

  useEffect(() => {
    if (!hasValidApiKey) return;
    const prevAuthFailure = (window as Window & { gm_authFailure?: () => void })
      .gm_authFailure;
    (window as Window & { gm_authFailure?: () => void }).gm_authFailure = () => {
      setMapAuthFailed(true);
      if (typeof prevAuthFailure === 'function') {
        prevAuthFailure();
      }
    };
    return () => {
      (window as Window & { gm_authFailure?: () => void }).gm_authFailure =
        prevAuthFailure;
    };
  }, [hasValidApiKey]);

  return (
    <section
      id="locations"
      aria-labelledby="locations-heading"
      className="border-b border-[#E2E7E4] bg-[#F9FAF9]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#1E4740]">
              Clinic Locations &amp; Google Maps
            </p>
            <h2
              id="locations-heading"
              className="font-display mt-2.5 text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#171C1A] sm:mt-3"
            >
              Three private clinics across West Bengal.
            </h2>
          </div>

          <p className="max-w-sm text-[13.5px] leading-relaxed text-[#53605B] sm:text-[14px]">
            Select any clinic below to view its location on Google Maps, opening
            hours, and available consultation days.
          </p>
        </div>

        {/* Separated Clinic Cards (left) + Dedicated Interactive Google Map (right) */}
        <div className="mt-9 grid grid-cols-1 items-stretch gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Multi-clinic directory cards */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            {CLINIC_LOCATIONS.map((clinic, index) => {
              const isSelected = clinic.id === selectedClinic.id;
              return (
                <article
                  key={clinic.id}
                  onClick={() => onSelectClinic(clinic.id)}
                  className={`cursor-pointer rounded-sm border p-5 transition-colors duration-150 sm:p-6 ${
                    isSelected
                      ? 'border-[#1E4740] bg-[#FFFFFF]'
                      : 'border-[#E2E7E4] bg-[#FFFFFF]/70 hover:border-[#B9C7C1] hover:bg-[#FFFFFF]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12px] font-medium text-[#1E4740] tabular-nums">
                        0{index + 1}. {clinic.neighborhood}
                      </p>
                      <h3 className="font-display mt-1 text-[22px] font-medium leading-tight text-[#171C1A] sm:text-[24px]">
                        {clinic.name}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectClinic(clinic.id);
                      }}
                      aria-pressed={isSelected}
                      className={`min-h-[38px] rounded-sm px-3 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[#1E4740] text-white'
                          : 'border border-[#D5DDD9] text-[#53605B] hover:border-[#1E4740] hover:text-[#171C1A]'
                      }`}
                    >
                      {isSelected ? 'Selected on Map' : 'View on Map'}
                    </button>
                  </div>

                  <address className="mt-3 not-italic text-[13.5px] leading-relaxed text-[#3F4B46] sm:text-[14px]">
                    {clinic.addressLine1}, {clinic.addressLine2}
                  </address>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[#53605B] tabular-nums sm:text-[13px]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#171C1A]">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#1E4740]" aria-hidden="true" />
                      <span>
                        {clinic.openDaysLabel} · {clinic.openingHoursLabel}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#1E4740]" aria-hidden="true" />
                      <span>{clinic.phone}</span>
                    </span>
                  </div>

                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#6E7B76]">
                    {clinic.transitNote}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E7E4]/80 pt-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookAtClinic(clinic.id);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-medium text-[#1E4740] transition-colors hover:text-[#163630] whitespace-nowrap"
                    >
                      <span>Book at {clinic.shortName}</span>
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={clinic.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex min-h-[40px] items-center gap-1 text-[12.5px] font-medium text-[#53605B] transition-colors hover:text-[#171C1A] whitespace-nowrap"
                    >
                      <span>Directions</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right column: Interactive Multi-Clinic Google Map */}
          <div className="relative min-h-[380px] w-full overflow-hidden rounded-sm border border-[#E2E7E4] bg-[#EEF2EF] sm:min-h-[440px] lg:col-span-7 lg:min-h-[540px]">
            {hasValidApiKey && !mapAuthFailed ? (
              <APIProvider
                apiKey={apiKey!}
                libraries={['marker']}
                language="en"
                region="IN"
              >
                <div className="relative h-[380px] w-full sm:h-[440px] lg:h-full">
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={MAP_DEFAULT_CENTER}
                    defaultZoom={12}
                    mapTypeId={mapTypeId}
                    gestureHandling="cooperative"
                    streetViewControl={false}
                    mapTypeControl={false}
                    fullscreenControl={true}
                    internalUsageAttributionIds={[
                      'gmp_mcp_codeassist_v1_aistudio',
                    ]}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <MultiClinicMapCanvas
                      selectedClinicId={selectedClinic.id}
                      onSelectClinic={onSelectClinic}
                      mapTypeId={mapTypeId}
                      onToggleMapType={setMapTypeId}
                    />
                  </GoogleMap>
                </div>
              </APIProvider>
            ) : (
              <LeafletMultiClinicMap
                selectedClinic={selectedClinic}
                onSelectClinic={onSelectClinic}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
