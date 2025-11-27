import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Layers as LayersIcon, MapPin } from 'lucide-react';
import type { MiningPermit } from '../App';

// Declare Leaflet global
declare const L: any;

interface LeafletMapProps {
  permits?: MiningPermit[];
  center?: [number, number];
  height?: string;
  onMapClick?: (lat: number, lng: number) => void;
  selectedLocation?: [number, number];
  zoom?: number;
  className?: string;
}

export default function LeafletMap({
  permits = [],
  center = [-6.2088, 106.8456],
  height = '500px',
  onMapClick,
  selectedLocation,
  zoom = 11,
  className = ''
}: LeafletMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const selectedMarkerRef = useRef<any>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentLayer, setCurrentLayer] = useState<'street' | 'satellite' | 'topo'>('street');

  useEffect(() => {
    if (!mapContainerRef.current || typeof L === 'undefined') return;

    // Initialize map
    const map = L.map(mapContainerRef.current, {
      center: center,
      zoom: zoom,
      zoomControl: false,
      attributionControl: true
    });

    mapRef.current = map;

    // Add ESRI World Street Map (default)
    const streetLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: '© Esri',
      maxZoom: 19
    });

    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: '© Esri',
      maxZoom: 19
    });

    const topoLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: '© Esri',
      maxZoom: 19
    });

    streetLayer.addTo(map);

    // Store layers for switching
    (map as any).layers = { street: streetLayer, satellite: satelliteLayer, topo: topoLayer };

    // Handle map clicks for location selection
    if (onMapClick) {
      map.on('click', (e: any) => {
        onMapClick(e.latlng.lat, e.latlng.lng);
      });
    }

    return () => {
      map.remove();
    };
  }, []);

  // Update markers when permits change
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    permits.forEach(permit => {
      const color = permit.status === 'active' ? '#86efac' : permit.status === 'pending' ? '#fde047' : '#fca5a5';
      const borderColor = permit.status === 'active' ? '#22c55e' : permit.status === 'pending' ? '#eab308' : '#ef4444';

      // Custom icon with elegant styling
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div class="relative group cursor-pointer">
            <svg width="40" height="52" viewBox="0 0 40 52" fill="none" class="drop-shadow-2xl transition-transform duration-300 group-hover:scale-110">
              <path
                d="M20 0C9.507 0 1 8.507 1 19C1 32.5 20 52 20 52C20 52 39 32.5 39 19C39 8.507 30.493 0 20 0Z"
                fill="${color}"
                stroke="${borderColor}"
                stroke-width="2"
              />
              <circle cx="20" cy="19" r="8" fill="white" opacity="0.9"/>
              <circle cx="20" cy="19" r="5" fill="${borderColor}"/>
            </svg>
          </div>
        `,
        iconSize: [40, 52],
        iconAnchor: [20, 52],
        popupAnchor: [0, -52]
      });

      const marker = L.marker(permit.location, { icon: customIcon }).addTo(mapRef.current);

      // Add circle for area coverage
      const circle = L.circle(permit.location, {
        color: borderColor,
        fillColor: color,
        fillOpacity: 0.15,
        radius: permit.area * 50,
        weight: 2
      }).addTo(mapRef.current);

      // Elegant popup
      const popupContent = `
        <div class="p-4 min-w-[280px]">
          <h3 class="text-lg font-semibold text-gray-900 mb-3">${permit.name}</h3>
          <div class="space-y-2.5">
            <div class="flex justify-between items-center py-2 border-b border-gray-100">
              <span class="text-sm text-gray-500">Perusahaan</span>
              <span class="text-sm text-gray-900 font-medium">${permit.company}</span>
            </div>
            <div class="flex justify-between items-center py-2 border-b border-gray-100">
              <span class="text-sm text-gray-500">No. Izin</span>
              <span class="text-sm text-gray-900 font-medium">${permit.permitNumber}</span>
            </div>
            <div class="flex justify-between items-center py-2 border-b border-gray-100">
              <span class="text-sm text-gray-500">Luas Area</span>
              <span class="text-sm text-gray-900 font-medium">${permit.area} ha</span>
            </div>
            <div class="flex justify-between items-center py-2 border-b border-gray-100">
              <span class="text-sm text-gray-500">Koordinat</span>
              <span class="text-sm text-gray-900 font-mono">${permit.location[0].toFixed(4)}, ${permit.location[1].toFixed(4)}</span>
            </div>
            <div class="flex justify-between items-center py-2 border-b border-gray-100">
              <span class="text-sm text-gray-500">Tanggal Terbit</span>
              <span class="text-sm text-gray-900">${permit.issueDate}</span>
            </div>
            <div class="flex justify-between items-center py-2 border-b border-gray-100">
              <span class="text-sm text-gray-500">Masa Berlaku</span>
              <span class="text-sm text-gray-900">${permit.expiryDate}</span>
            </div>
            <div class="flex justify-between items-center pt-2">
              <span class="text-sm text-gray-500">Status</span>
              <span class="px-3 py-1 rounded-full text-xs font-medium ${
                permit.status === 'active'
                  ? 'bg-green-100 text-green-700 border border-green-200'
                  : permit.status === 'pending'
                  ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                  : 'bg-red-100 text-red-700 border border-red-200'
              }">
                ${permit.status === 'active' ? 'Aktif' : permit.status === 'pending' ? 'Pending' : 'Expired'}
              </span>
            </div>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, {
        className: 'elegant-popup',
        maxWidth: 350,
        minWidth: 280
      });

      markersRef.current.push(marker, circle);
    });
  }, [permits]);

  // Update selected location marker
  useEffect(() => {
    if (!mapRef.current) return;

    // Remove previous selected marker
    if (selectedMarkerRef.current) {
      selectedMarkerRef.current.remove();
      selectedMarkerRef.current = null;
    }

    // Add new selected marker
    if (selectedLocation) {
      const selectedIcon = L.divIcon({
        className: 'selected-marker',
        html: `
          <div class="animate-bounce">
            <svg width="48" height="62" viewBox="0 0 40 52" fill="none" class="drop-shadow-2xl">
              <path
                d="M20 0C9.507 0 1 8.507 1 19C1 32.5 20 52 20 52C20 52 39 32.5 39 19C39 8.507 30.493 0 20 0Z"
                fill="#86efac"
                stroke="#059669"
                stroke-width="3"
              />
              <circle cx="20" cy="19" r="8" fill="white" opacity="0.95"/>
              <circle cx="20" cy="19" r="5" fill="#059669"/>
            </svg>
          </div>
        `,
        iconSize: [48, 62],
        iconAnchor: [24, 62]
      });

      selectedMarkerRef.current = L.marker(selectedLocation, { icon: selectedIcon }).addTo(mapRef.current);
      mapRef.current.setView(selectedLocation, mapRef.current.getZoom());
    }
  }, [selectedLocation]);

  // Switch map layers
  const switchLayer = (layerType: 'street' | 'satellite' | 'topo') => {
    if (!mapRef.current) return;

    const layers = (mapRef.current as any).layers;
    
    // Remove current layer
    Object.values(layers).forEach((layer: any) => layer.remove());

    // Add selected layer
    layers[layerType].addTo(mapRef.current);
    setCurrentLayer(layerType);
  };

  const toggleFullscreen = () => {
    if (!mapContainerRef.current) return;
    
    try {
      if (!isFullscreen) {
        // Check if fullscreen API is available
        if (mapContainerRef.current.requestFullscreen) {
          mapContainerRef.current.requestFullscreen().catch((err) => {
            console.log('Fullscreen not available:', err);
            // Fallback: just toggle the state for visual effect
            setIsFullscreen(!isFullscreen);
          });
        } else {
          // Fallback: just toggle the state
          setIsFullscreen(!isFullscreen);
        }
      } else {
        if (document.exitFullscreen && document.fullscreenElement) {
          document.exitFullscreen().catch((err) => {
            console.log('Exit fullscreen error:', err);
            setIsFullscreen(false);
          });
        } else {
          setIsFullscreen(false);
        }
      }
    } catch (error) {
      console.log('Fullscreen error:', error);
      // Just toggle the state as fallback
      setIsFullscreen(!isFullscreen);
    }

    // Invalidate map size after fullscreen toggle
    setTimeout(() => {
      mapRef.current?.invalidateSize();
    }, 100);
  };

  return (
    <div className={`relative ${className}`}>
      <div
        ref={mapContainerRef}
        className="rounded-2xl overflow-hidden shadow-elegant-xl border-2 border-gray-800/10"
        style={{ height: isFullscreen ? '100vh' : height, width: isFullscreen ? '100vw' : '100%', position: isFullscreen ? 'fixed' : 'relative', top: isFullscreen ? 0 : 'auto', left: isFullscreen ? 0 : 'auto', zIndex: isFullscreen ? 9999 : 'auto' }}
      />

      {/* Map Controls Overlay */}
      <div className="absolute top-6 right-6 flex flex-col gap-3 z-[1000]">
        {/* Layer Selector */}
        <div className="bg-white/95 backdrop-blur-xl rounded-xl shadow-elegant-lg border border-gray-200/50 overflow-hidden">
          <button
            onClick={() => switchLayer('street')}
            className={`w-full px-4 py-2.5 text-sm transition-all border-b border-gray-100 ${
              currentLayer === 'street'
                ? 'bg-green-50 text-green-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <LayersIcon className="w-4 h-4 inline-block mr-2" />
            Street
          </button>
          <button
            onClick={() => switchLayer('satellite')}
            className={`w-full px-4 py-2.5 text-sm transition-all border-b border-gray-100 ${
              currentLayer === 'satellite'
                ? 'bg-green-50 text-green-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <LayersIcon className="w-4 h-4 inline-block mr-2" />
            Satellite
          </button>
          <button
            onClick={() => switchLayer('topo')}
            className={`w-full px-4 py-2.5 text-sm transition-all ${
              currentLayer === 'topo'
                ? 'bg-green-50 text-green-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <LayersIcon className="w-4 h-4 inline-block mr-2" />
            Topographic
          </button>
        </div>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="p-3.5 bg-white/95 backdrop-blur-xl rounded-xl shadow-elegant-lg hover:bg-gray-50 transition-all border border-gray-200/50 group"
          title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? (
            <Minimize2 className="w-5 h-5 text-gray-700 group-hover:text-green-600" />
          ) : (
            <Maximize2 className="w-5 h-5 text-gray-700 group-hover:text-green-600" />
          )}
        </button>
      </div>

      {/* Pin Mode Indicator */}
      {onMapClick && (
        <div className="absolute top-6 left-6 z-[1000] pointer-events-none">
          <div className="bg-green-50/95 backdrop-blur-xl px-5 py-3 rounded-xl shadow-elegant-lg border border-green-200/50 flex items-center gap-3 animate-fade-in">
            <MapPin className="w-5 h-5 text-green-600 animate-pulse" />
            <span className="text-green-700 font-medium">Klik pada peta untuk menandai lokasi</span>
          </div>
        </div>
      )}

      {/* Add custom CSS for elegant popups */}
      <style>{`
        .leaflet-popup-content-wrapper {
          border-radius: 16px;
          padding: 0;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }
        .leaflet-popup-content {
          margin: 0;
          font-family: 'Inter', sans-serif;
        }
        .leaflet-popup-tip {
          box-shadow: 0 3px 6px rgba(0, 0, 0, 0.1);
        }
        .custom-marker,
        .selected-marker {
          background: transparent;
          border: none;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce {
          animation: bounce 1s infinite;
        }
      `}</style>
    </div>
  );
}