import { useEffect, useRef, useState } from 'react';
import { MapPin, Maximize2, Minimize2 } from 'lucide-react';
import type { MiningPermit } from '../App';

interface EsriMapProps {
  permits?: MiningPermit[];
  center?: [number, number];
  height?: string;
  onMapClick?: (lat: number, lng: number) => void;
  selectedLocation?: [number, number];
  zoom?: number;
  className?: string;
}

export default function EsriMap({
  permits = [],
  center = [-6.2088, 106.8456],
  height = '500px',
  onMapClick,
  selectedLocation,
  zoom = 11,
  className = ''
}: EsriMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedPermit, setSelectedPermit] = useState<MiningPermit | null>(null);

  const toggleFullscreen = () => {
    if (!mapContainerRef.current) return;
    
    if (!isFullscreen) {
      if (mapContainerRef.current.requestFullscreen) {
        mapContainerRef.current.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    setIsFullscreen(!isFullscreen);
  };

  // Build OpenStreetMap embed URL with markers
  const buildMapUrl = () => {
    const baseUrl = 'https://www.openstreetmap.org/export/embed.html';
    const params = new URLSearchParams({
      bbox: `${center[1] - 0.1},${center[0] - 0.1},${center[1] + 0.1},${center[0] + 0.1}`,
      layer: 'mapnik',
      marker: `${center[0]},${center[1]}`
    });
    return `${baseUrl}?${params}`;
  };

  const getMarkerStyle = (permit: MiningPermit) => {
    const colors = {
      active: { bg: '#86efac', border: '#22c55e', shadow: 'rgba(34, 197, 94, 0.3)' },
      pending: { bg: '#fde047', border: '#eab308', shadow: 'rgba(234, 179, 8, 0.3)' },
      expired: { bg: '#fca5a5', border: '#ef4444', shadow: 'rgba(239, 68, 68, 0.3)' }
    };
    return colors[permit.status];
  };

  return (
    <div 
      ref={mapContainerRef}
      className={`relative rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-800/10 ${className}`}
      style={{ height: isFullscreen ? '100vh' : height }}
    >
      {/* Map Container using div with background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200">
        {/* ESRI Basemap using img tiles */}
        <div className="absolute inset-0">
          <iframe
            ref={iframeRef}
            src={buildMapUrl()}
            className="w-full h-full border-0"
            title="ESRI Map"
            loading="lazy"
          />
        </div>

        {/* Overlay for markers and controls */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Custom Markers Overlay */}
          {permits.map((permit) => {
            const style = getMarkerStyle(permit);
            // Simple position calculation for demo
            const offsetX = (permit.location[1] - center[1]) * 3000 + 50;
            const offsetY = (center[0] - permit.location[0]) * 3000 + 50;
            
            return (
              <div
                key={permit.id}
                className="absolute transform -translate-x-1/2 -translate-y-full pointer-events-auto cursor-pointer group"
                style={{ 
                  left: `${offsetX}%`, 
                  top: `${offsetY}%`,
                  zIndex: selectedPermit?.id === permit.id ? 30 : 20
                }}
                onClick={() => setSelectedPermit(permit)}
              >
                {/* Area Circle */}
                <div
                  className="absolute rounded-full opacity-20 group-hover:opacity-30 transition-all duration-300"
                  style={{
                    backgroundColor: style.bg,
                    width: `${Math.min(permit.area * 3, 150)}px`,
                    height: `${Math.min(permit.area * 3, 150)}px`,
                    left: '50%',
                    bottom: '0',
                    transform: 'translate(-50%, 50%)',
                    boxShadow: `0 0 30px ${style.shadow}`
                  }}
                />
                
                {/* Marker Pin - Elegant SVG */}
                <div className="relative group-hover:scale-110 transition-transform duration-300">
                  <svg width="40" height="52" viewBox="0 0 40 52" fill="none" className="drop-shadow-2xl">
                    <path
                      d="M20 0C9.507 0 1 8.507 1 19C1 32.5 20 52 20 52C20 52 39 32.5 39 19C39 8.507 30.493 0 20 0Z"
                      fill={style.bg}
                      stroke={style.border}
                      strokeWidth="2"
                    />
                    <circle cx="20" cy="19" r="8" fill="white" opacity="0.9"/>
                    <circle cx="20" cy="19" r="5" fill={style.border}/>
                  </svg>
                  
                  {/* Pulse effect */}
                  <div 
                    className="absolute top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full animate-ping opacity-20"
                    style={{ backgroundColor: style.bg }}
                  />
                </div>

                {/* Label on hover */}
                <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                  <div className="bg-gray-900/95 backdrop-blur-md px-4 py-2 rounded-lg shadow-xl border border-green-300/20 whitespace-nowrap">
                    <p className="text-green-300 text-sm">{permit.name}</p>
                    <p className="text-green-200/60 text-xs">{permit.company}</p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Selected Location Pin (for admin) */}
          {selectedLocation && (
            <div
              className="absolute transform -translate-x-1/2 -translate-y-full pointer-events-none"
              style={{ 
                left: '50%', 
                top: '50%',
                zIndex: 40
              }}
            >
              <div className="relative animate-bounce">
                <svg width="48" height="60" viewBox="0 0 40 52" fill="none" className="drop-shadow-2xl">
                  <path
                    d="M20 0C9.507 0 1 8.507 1 19C1 32.5 20 52 20 52C20 52 39 32.5 39 19C39 8.507 30.493 0 20 0Z"
                    fill="#86efac"
                    stroke="#059669"
                    strokeWidth="3"
                  />
                  <circle cx="20" cy="19" r="8" fill="white" opacity="0.95"/>
                  <MapPin className="absolute top-2.5 left-1/2 transform -translate-x-1/2 w-5 h-5 text-gray-900" />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Controls Overlay */}
        <div className="absolute top-6 right-6 flex flex-col gap-3 pointer-events-auto z-50">
          <button
            onClick={toggleFullscreen}
            className="p-3 bg-gray-900/90 backdrop-blur-xl rounded-xl shadow-2xl hover:bg-gray-800 transition-all duration-300 border border-green-300/20 group"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? (
              <Minimize2 className="w-5 h-5 text-green-300 group-hover:text-green-200" />
            ) : (
              <Maximize2 className="w-5 h-5 text-green-300 group-hover:text-green-200" />
            )}
          </button>
        </div>

        {/* Pin Mode Indicator */}
        {onMapClick && (
          <div className="absolute top-6 left-6 pointer-events-none z-50">
            <div className="bg-green-300/20 backdrop-blur-xl px-5 py-3 rounded-xl shadow-xl border border-green-300/30 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-green-300 animate-pulse" />
              <span className="text-green-300">Klik pada peta untuk menandai lokasi</span>
            </div>
          </div>
        )}

        {/* Map Attribution */}
        <div className="absolute bottom-6 right-6 pointer-events-none z-40">
          <div className="bg-gray-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs text-green-200/60 border border-gray-700/50">
            © OpenStreetMap contributors
          </div>
        </div>

        {/* Coordinates Display */}
        <div className="absolute bottom-6 left-6 pointer-events-none z-40">
          <div className="bg-gray-900/80 backdrop-blur-md px-4 py-2 rounded-lg text-xs border border-gray-700/50">
            <div className="flex items-center gap-4 text-green-300">
              <span>Lat: {center[0].toFixed(4)}</span>
              <span className="text-gray-600">|</span>
              <span>Lng: {center[1].toFixed(4)}</span>
              <span className="text-gray-600">|</span>
              <span>Zoom: {zoom}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Permit Popup */}
      {selectedPermit && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md border-2 border-gray-800/10 animate-in">
            <button
              onClick={() => setSelectedPermit(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="mb-6">
              <h3 className="text-gray-900 mb-2 pr-8">{selectedPermit.name}</h3>
              <p className="text-gray-600">{selectedPermit.company}</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">No. Izin</span>
                <span className="text-gray-900">{selectedPermit.permitNumber}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Luas Area</span>
                <span className="text-gray-900">{selectedPermit.area} ha</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Koordinat</span>
                <span className="text-gray-900 text-sm">
                  {selectedPermit.location[0].toFixed(4)}, {selectedPermit.location[1].toFixed(4)}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Tanggal Terbit</span>
                <span className="text-gray-900">{selectedPermit.issueDate}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Masa Berlaku</span>
                <span className="text-gray-900">{selectedPermit.expiryDate}</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-500">Status</span>
                <span
                  className={`px-4 py-1.5 rounded-full text-sm ${
                    selectedPermit.status === 'active'
                      ? 'bg-green-100 text-green-700 border border-green-200'
                      : selectedPermit.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                      : 'bg-red-100 text-red-700 border border-red-200'
                  }`}
                >
                  {selectedPermit.status === 'active' ? 'Aktif' : selectedPermit.status === 'pending' ? 'Pending' : 'Expired'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
