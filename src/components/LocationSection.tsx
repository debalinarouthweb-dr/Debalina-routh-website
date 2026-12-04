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
import { Compass, ExternalLink, MapPin, Phone, Mail } from 'lucide-react';
import { OFFICE_HOURS, PRACTICE_INFO } from '../data/practiceData';

type MapLayerType = 'roadmap' | 'hybrid';

function ClinicMapMarkerAndControls({
  mapTypeId,
  onToggleMapType,
}: {
  mapTypeId: MapLayerType;
  onToggleMapType: (layer: MapLayerType) => void;
}) {
  const map = useMap();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleRecenter = () => {
    if (!map) return;
    map.panTo(PRACTICE_INFO.coordinates);
    map.setZoom(16);
    setInfoOpen(true);
  };

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={PRACTICE_INFO.coordinates}
        title={PRACTICE_INFO.doctorName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#1E4740"
          borderColor="#132F2A"
          glyphColor="#FFFFFF"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#171C1A]">
            <p className="font-display text-[17px] font-semibold leading-tight text-[#171C1A]">
              {PRACTICE_INFO.doctorName}
            </p>
            <p className="mt-1 text-[12px] leading-snug text-[#53605B]">
              {PRACTICE_INFO.addressLine1}
              <br />
              {PRACTICE_INFO.addressLine2}
            </p>
            <a
              href={PRACTICE_INFO.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-[#1E4740] underline underline-offset-2 hover:text-[#163630]"
            >
              <span>Open Directions</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}

      {/* Floating minimalist map controls */}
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
          onClick={handleRecenter}
          className="pointer-events-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#E2E7E4] bg-[#FFFFFF]/95 px-3.5 text-[12px] font-medium text-[#171C1A] shadow-sm backdrop-blur-sm transition-colors duration-150 hover:border-[#1E4740] hover:text-[#1E4740] whitespace-nowrap"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Recenter Office</span>
        </button>
      </div>
    </>
  );
}

function InteractiveNeighborhoodFallback() {
  const [pinFocused, setPinFocused] = useState(true);

  return (
    <div className="relative flex h-full min-h-[440px] w-full flex-col justify-between overflow-hidden bg-[#EEF2EF]">
      {/* Architectural vector street map of Back Bay, Boston */}
      <svg
        viewBox="0 0 800 560"
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="800" height="560" fill="#EFF3F0" />

        {/* Charles River edge */}
        <path
          d="M0 0 H800 V72 Q620 88 400 76 T0 84 Z"
          fill="#DCE6E3"
        />
        <text
          x="595"
          y="44"
          fill="#5B736D"
          fontSize="12"
          letterSpacing="2"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          CHARLES RIVER
        </text>

        {/* Commonwealth Ave Mall greenway */}
        <rect x="0" y="216" width="800" height="22" fill="#D5E3DC" />
        <line x1="0" y1="214" x2="800" y2="214" stroke="#FFFFFF" strokeWidth="7" />
        <line x1="0" y1="240" x2="800" y2="240" stroke="#FFFFFF" strokeWidth="7" />

        {/* Horizontal Back Bay avenues */}
        <line x1="0" y1="126" x2="800" y2="126" stroke="#FFFFFF" strokeWidth="6" />
        <line x1="0" y1="170" x2="800" y2="170" stroke="#FFFFFF" strokeWidth="5" />
        <line x1="0" y1="312" x2="800" y2="312" stroke="#FFFFFF" strokeWidth="7" />
        <line x1="0" y1="392" x2="800" y2="392" stroke="#FFFFFF" strokeWidth="9" />
        <line x1="0" y1="478" x2="800" y2="478" stroke="#E2E8E4" strokeWidth="6" />

        {/* Vertical alphabetical cross streets */}
        <line x1="125" y1="80" x2="125" y2="560" stroke="#FFFFFF" strokeWidth="5" />
        <line x1="255" y1="80" x2="255" y2="560" stroke="#FFFFFF" strokeWidth="5" />
        <line x1="385" y1="80" x2="385" y2="560" stroke="#FFFFFF" strokeWidth="6" />
        <line x1="515" y1="80" x2="515" y2="560" stroke="#FFFFFF" strokeWidth="5" />
        <line x1="650" y1="80" x2="650" y2="560" stroke="#FFFFFF" strokeWidth="6" />

        {/* Subtle city blocks */}
        <g fill="#E6ECE8">
          <rect x="136" y="136" width="108" height="24" rx="2" />
          <rect x="266" y="136" width="108" height="24" rx="2" />
          <rect x="396" y="136" width="108" height="24" rx="2" />
          <rect x="526" y="136" width="112" height="24" rx="2" />
          <rect x="136" y="252" width="108" height="48" rx="2" />
          <rect x="266" y="252" width="108" height="48" rx="2" />
          <rect x="396" y="252" width="108" height="48" rx="2" />
          <rect x="526" y="252" width="112" height="48" rx="2" />
          <rect x="136" y="326" width="108" height="52" rx="2" />
          <rect x="266" y="326" width="108" height="52" rx="2" />
          <rect x="396" y="326" width="108" height="52" rx="2" />
          <rect x="526" y="326" width="112" height="52" rx="2" />
        </g>

        {/* Street labels */}
        <g
          fill="#61706B"
          fontSize="11"
          fontWeight="500"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          <text x="24" y="122">BEACON STREET</text>
          <text x="24" y="166">MARLBOROUGH STREET</text>
          <text x="24" y="231" fill="#1E4740" fontWeight="600">
            COMMONWEALTH AVENUE
          </text>
          <text x="24" y="308">NEWBURY STREET</text>
          <text x="24" y="388">BOYLSTON STREET</text>
        </g>

        {/* Cross street labels */}
        <g
          fill="#75847F"
          fontSize="10"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          <text x="262" y="458">GLOUCESTER ST</text>
          <text x="392" y="458">FAIRFIELD ST</text>
          <text x="522" y="458">EXETER ST</text>
        </g>

        {/* Nearby transit markers */}
        <g fontFamily="Plus Jakarta Sans, sans-serif">
          <circle cx="515" cy="392" r="5" fill="#1E4740" fillOpacity="0.45" />
          <text x="528" y="410" fill="#4E5C57" fontSize="11">
            Copley Station (Green Line · 4 min walk)
          </text>
        </g>
      </svg>

      {/* Interactive practice pin */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center p-6">
        <button
          type="button"
          onClick={() => setPinFocused((prev) => !prev)}
          aria-expanded={pinFocused}
          aria-label="Toggle clinic address card on map"
          className="group flex flex-col items-center focus-visible:outline-none"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#1E4740] text-white shadow-md transition-transform duration-150 group-hover:scale-105">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
        </button>

        {pinFocused && (
          <div className="mt-3 w-full max-w-[300px] rounded-sm border border-[#E2E7E4] bg-[#FFFFFF]/98 p-4 shadow-sm backdrop-blur-sm">
            <p className="font-display text-[19px] font-medium text-[#171C1A]">
              {PRACTICE_INFO.doctorName}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#53605B]">
              {PRACTICE_INFO.addressLine1}
              <br />
              {PRACTICE_INFO.addressLine2}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-[#E2E7E4] pt-3">
              <span className="text-[11.5px] text-[#6E7B76] tabular-nums">
                42.3505° N, 71.0844° W
              </span>
              <a
                href={PRACTICE_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#1E4740] hover:text-[#163630]"
              >
                <span>Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Subtle bottom bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E7E4] bg-[#FFFFFF]/90 px-4 py-2.5 text-[12px] text-[#53605B] backdrop-blur-sm">
        <span>Back Bay Office Map · Interactive Google Maps activates when API key is connected</span>
        <a
          href={PRACTICE_INFO.googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#1E4740] underline underline-offset-2 hover:text-[#163630] whitespace-nowrap"
        >
          Open full map
        </a>
      </div>
    </div>
  );
}

export function LocationSection() {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim();
  const hasValidApiKey =
    Boolean(apiKey) && apiKey !== 'MY_GOOGLE_MAPS_API_KEY';

  const [mapTypeId, setMapTypeId] = useState<MapLayerType>('roadmap');
  const [mapAuthFailed, setMapAuthFailed] = useState(false);

  useEffect(() => {
    if (!hasValidApiKey) return;
    const prevAuthFailure = (window as Window & { gm_authFailure?: () => void }).gm_authFailure;
    (window as Window & { gm_authFailure?: () => void }).gm_authFailure = () => {
      setMapAuthFailed(true);
      if (typeof prevAuthFailure === 'function') {
        prevAuthFailure();
      }
    };
    return () => {
      (window as Window & { gm_authFailure?: () => void }).gm_authFailure = prevAuthFailure;
    };
  }, [hasValidApiKey]);

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="border-b border-[#E2E7E4] bg-[#F9FAF9]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-xl">
          <p className="text-[13px] font-medium text-[#1E4740]">
            Office Location &amp; Hours
          </p>
          <h2
            id="location-heading"
            className="font-display mt-3 text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#171C1A]"
          >
            A quiet brownstone practice on Commonwealth Avenue.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Address, hours, transit, direct contact */}
          <div className="flex flex-col justify-between rounded-sm border border-[#E2E7E4] bg-[#FFFFFF] p-7 lg:col-span-5 lg:p-9">
            <div className="space-y-8">
              <div>
                <h3 className="text-[13px] font-medium text-[#6E7B76]">
                  Practice Address
                </h3>
                <address className="mt-2.5 not-italic text-[15.5px] leading-relaxed text-[#171C1A]">
                  <span className="block font-medium">
                    {PRACTICE_INFO.addressLine1}
                  </span>
                  <span className="block">{PRACTICE_INFO.addressLine2}</span>
                  <span className="mt-1 block text-[13.5px] text-[#53605B]">
                    {PRACTICE_INFO.neighborhood}
                  </span>
                </address>
              </div>

              {/* Hours schedule */}
              <div className="border-t border-[#E2E7E4] pt-6">
                <h3 className="text-[13px] font-medium text-[#6E7B76]">
                  Consultation Hours
                </h3>
                <dl className="mt-3 space-y-2.5 text-[13.5px]">
                  {OFFICE_HOURS.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-[#171C1A]">{row.days}</dt>
                      <dd className="text-right text-[#53605B] tabular-nums">
                        <span className="font-medium text-[#171C1A]">
                          {row.hours}
                        </span>
                        <span className="ml-2 hidden text-[12px] text-[#6E7B76] sm:inline">
                          · {row.note}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Access & Transit */}
              <div className="border-t border-[#E2E7E4] pt-6">
                <h3 className="text-[13px] font-medium text-[#6E7B76]">
                  Transit &amp; Arrival
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#53605B]">
                  Four minutes on foot from Copley Station (Green Line) and seven
                  minutes from Back Bay Station (Orange Line &amp; Commuter Rail).
                  Metered parking along Commonwealth Avenue and garage access at
                  Newbury Street. Elevator access to Suite 4B.
                </p>
              </div>

              {/* Direct contact */}
              <div className="border-t border-[#E2E7E4] pt-6">
                <h3 className="text-[13px] font-medium text-[#6E7B76]">
                  Direct Office Contact
                </h3>
                <div className="mt-3 flex flex-col gap-2 text-[14px]">
                  <a
                    href={`tel:${PRACTICE_INFO.phone.replace(/[^0-9]/g, '')}`}
                    className="inline-flex items-center gap-2.5 text-[#171C1A] transition-colors hover:text-[#1E4740] tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#1E4740]" aria-hidden="true" />
                    <span>{PRACTICE_INFO.phone}</span>
                  </a>
                  <a
                    href={`mailto:${PRACTICE_INFO.email}`}
                    className="inline-flex items-center gap-2.5 text-[#171C1A] transition-colors hover:text-[#1E4740]"
                  >
                    <Mail className="h-4 w-4 text-[#1E4740]" aria-hidden="true" />
                    <span className="truncate">{PRACTICE_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#E2E7E4] pt-6">
              <a
                href={PRACTICE_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#1E4740] px-5 py-2.5 text-[13.5px] font-medium text-[#1E4740] transition-colors duration-150 hover:bg-[#1E4740] hover:text-white whitespace-nowrap"
              >
                <span>Get Directions in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Interactive Google Map */}
          <div className="relative min-h-[440px] w-full overflow-hidden rounded-sm border border-[#E2E7E4] bg-[#EEF2EF] lg:col-span-7 lg:min-h-[540px]">
            {hasValidApiKey && !mapAuthFailed ? (
              <APIProvider
                apiKey={apiKey!}
                libraries={['marker']}
                language="en"
                region="US"
              >
                <div className="relative h-[460px] w-full lg:h-full">
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={PRACTICE_INFO.coordinates}
                    defaultZoom={16}
                    mapTypeId={mapTypeId}
                    gestureHandling="cooperative"
                    streetViewControl={false}
                    mapTypeControl={false}
                    fullscreenControl={true}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <ClinicMapMarkerAndControls
                      mapTypeId={mapTypeId}
                      onToggleMapType={setMapTypeId}
                    />
                  </GoogleMap>
                </div>
              </APIProvider>
            ) : (
              <InteractiveNeighborhoodFallback />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
