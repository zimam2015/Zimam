/// <reference types="google.maps" />
import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface ResolvedLocation {
  lat: number;
  lng: number;
  formattedAddress: string;
}

const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=30,+Post+Office+Road,+Badulla,+Sri+Lanka';

function BadullaMapInner() {
  const placesLib = useMapsLibrary('places');
  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, markerEl] = useAdvancedMarkerRef();

  const inFlightRef = useRef(false);
  const lastKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    const queryKey = 'Post Office Road, Badulla, Sri Lanka';
    if (lastKeyRef.current === queryKey || inFlightRef.current) return;
    inFlightRef.current = true;

    let cancelled = false;
    void placesLib.Place.searchByText({
      textQuery: queryKey,
      fields: ['displayName', 'location', 'formattedAddress'],
      region: 'lk',
      language: 'en',
      maxResultCount: 1,
    })
      .then((response: { places: google.maps.places.Place[] }) => {
        lastKeyRef.current = queryKey;
        if (cancelled) return;
        const first = response.places?.[0];
        if (first?.location) {
          setResolved({
            lat: first.location.lat(),
            lng: first.location.lng(),
            formattedAddress: first.formattedAddress || BUSINESS_INFO.address,
          });
        } else {
          setLoadError('Location lookup returned no coordinates.');
        }
      })
      .catch((err: unknown) => {
        lastKeyRef.current = queryKey;
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('429') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLoadError('Interactive map temporarily unavailable.');
      })
      .finally(() => {
        inFlightRef.current = false;
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (loadError) {
    return (
      <div className="h-[340px] sm:h-[380px] w-full rounded-xl bg-[#091734] border border-blue-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-8 h-8 text-red-500 mb-3" />
        <p className="font-display text-base font-bold">{BUSINESS_INFO.name}</p>
        <p className="mt-1 text-sm text-blue-100 max-w-sm">{BUSINESS_INFO.address}</p>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#091734] bg-white rounded-lg hover:bg-slate-100 transition-colors"
        >
          <span>Open Badulla Location in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 text-red-600" />
        </a>
      </div>
    );
  }

  if (!resolved) {
    return (
      <div className="h-[340px] sm:h-[380px] w-full rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center p-6 text-center">
        <div>
          <MapPin className="w-6 h-6 text-blue-800 mx-auto mb-2" />
          <p className="text-sm font-medium text-slate-700">
            Locating Post Office Road, Badulla on Google Maps...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[340px] sm:h-[380px] w-full rounded-xl overflow-hidden border border-slate-200">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: resolved.lat, lng: resolved.lng }}
        defaultZoom={16}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={{ lat: resolved.lat, lng: resolved.lng }}
          title={BUSINESS_INFO.name}
          onClick={() => setInfoOpen(true)}
        >
          <Pin background="#091734" borderColor="#dc2626" glyphColor="#ffffff" />
        </AdvancedMarker>

        {infoOpen && markerEl && (
          <InfoWindow
            anchor={markerEl}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-slate-900">
              <p className="font-bold text-sm text-[#091734]">{BUSINESS_INFO.name}</p>
              <p className="text-xs text-slate-600 mt-1">{BUSINESS_INFO.address}</p>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-red-600 hover:underline"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function BadullaStoreMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="h-[340px] sm:h-[380px] w-full rounded-xl bg-[#091734] border border-blue-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-8 h-8 text-red-500 mb-3" />
        <p className="font-display text-base font-bold">{BUSINESS_INFO.name}</p>
        <p className="mt-1 text-sm text-blue-100 max-w-sm">{BUSINESS_INFO.address}</p>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#091734] bg-white rounded-lg hover:bg-slate-100 transition-colors"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 text-red-600" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="en"
      region="LK"
      libraries={['places', 'marker']}
    >
      <BadullaMapInner />
    </APIProvider>
  );
}
