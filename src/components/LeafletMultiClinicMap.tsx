'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CLINIC_LOCATIONS, type ClinicLocation } from '../data/practiceData';

interface LeafletMultiClinicMapProps {
  selectedClinic: ClinicLocation;
  onSelectClinic: (clinicId: string) => void;
}

export function LeafletMultiClinicMap({
  selectedClinic,
  onSelectClinic,
}: LeafletMultiClinicMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [selectedClinic.coordinates.lat, selectedClinic.coordinates.lng],
      zoom: 12,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const bounds = L.latLngBounds([]);

    CLINIC_LOCATIONS.forEach((clinic, index) => {
      const latLng: [number, number] = [
        clinic.coordinates.lat,
        clinic.coordinates.lng,
      ];
      bounds.extend(latLng);

      const isSelected = clinic.id === selectedClinic.id;
      const marker = L.circleMarker(latLng, {
        radius: isSelected ? 11 : 8,
        color: '#171C1A',
        weight: isSelected ? 2.5 : 1.5,
        fillColor: isSelected ? '#1E4740' : '#4A6B62',
        fillOpacity: 0.95,
      }).addTo(map);

      const popupEl = document.createElement('div');
      popupEl.style.fontFamily = 'system-ui, sans-serif';
      popupEl.style.minWidth = '180px';

      const titleEl = document.createElement('strong');
      titleEl.style.color = '#171C1A';
      titleEl.style.fontSize = '13px';
      titleEl.textContent = `${index + 1}. ${clinic.name}`;

      const addrEl = document.createElement('span');
      addrEl.style.color = '#53605B';
      addrEl.style.fontSize = '12px';
      addrEl.style.display = 'block';
      addrEl.style.marginTop = '2px';
      addrEl.textContent = `${clinic.addressLine1}, ${clinic.addressLine2}`;

      const linkEl = document.createElement('a');
      linkEl.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${clinic.coordinates.lat},${clinic.coordinates.lng}`
      )}`;
      linkEl.target = '_blank';
      linkEl.rel = 'noopener noreferrer';
      linkEl.style.color = '#1E4740';
      linkEl.style.fontSize = '12px';
      linkEl.style.fontWeight = '600';
      linkEl.style.display = 'inline-block';
      linkEl.style.marginTop = '4px';
      linkEl.textContent = 'Get Directions →';

      popupEl.appendChild(titleEl);
      popupEl.appendChild(addrEl);
      popupEl.appendChild(linkEl);
      marker.bindPopup(popupEl);

      marker.on('click', () => {
        onSelectClinic(clinic.id);
      });

      markersRef.current.set(clinic.id, marker);
    });

    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
    }

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((marker, id) => {
      const isSelected = id === selectedClinic.id;
      marker.setStyle({
        radius: isSelected ? 11 : 8,
        weight: isSelected ? 2.5 : 1.5,
        fillColor: isSelected ? '#1E4740' : '#4A6B62',
      });
      if (isSelected) {
        marker.openPopup();
      }
    });

    map.panTo([selectedClinic.coordinates.lat, selectedClinic.coordinates.lng], {
      animate: true,
    });
  }, [selectedClinic]);

  return (
    <div className="relative h-[380px] w-full sm:h-[440px] lg:h-full">
      <div ref={containerRef} className="h-full w-full z-0" />
    </div>
  );
}
