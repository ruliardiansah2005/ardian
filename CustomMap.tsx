import { useState } from 'react';
import { MapPin, ZoomIn, ZoomOut, Layers } from 'lucide-react';
import type { MiningPermit } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CustomMapProps {
  permits: MiningPermit[];
  center?: [number, number];
  height?: string;
  showControls?: boolean;
}

export default function CustomMap({ permits, center = [-6.2088, 106.8456], height = '400px', showControls = true }: CustomMapProps) {
  const [zoom, setZoom] = useState(1);
  const [selectedPermit, setSelectedPermit] = useState<MiningPermit | null>(null);
  const [mapType, setMapType] = useState<'street' | 'satellite'>('street');

  // Calculate position on map (simplified projection)
  const getMarkerPosition = (location: [number, number]) => {
    const centerLat = center[0];
    const centerLng = center[1];
    
    // Simple offset calculation (not a real projection, just for demo)
    const x = 50 + (location[1] - centerLng) * 1000 * zoom;
    const y = 50 + (centerLat - location[0]) * 1000 * zoom;
    
    return { x: `${x}%`, y: `${y}%` };
  };

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'pending': return '#f59e0b';
      default: return '#ef4444';
    }
  };

  return (
    <div className="relative rounded-lg overflow-hidden" style={{ height }}>
      {/* Map Background */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src={mapType === 'satellite' 
            ? "https://images.unsplash.com/photo-1589519160732-57fc498494f8?w=1200&q=80"
            : "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80"
          }
          alt="Map"
          className="w-full h-full object-cover"
        />
        {/* Map Overlay */}
        <div className="absolute inset-0 bg-blue-900/20"></div>
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      {/* Markers */}
      {permits.map((permit) => {
        const pos = getMarkerPosition(permit.location);
        const color = getMarkerColor(permit.status);
        
        return (
          <div
            key={permit.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{ left: pos.x, top: pos.y }}
            onClick={() => setSelectedPermit(permit)}
          >
            {/* Area Circle */}
            <div
              className="absolute rounded-full opacity-30 group-hover:opacity-50 transition-opacity"
              style={{
                backgroundColor: color,
                width: `${permit.area * 2}px`,
                height: `${permit.area * 2}px`,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)'
              }}
            ></div>
            
            {/* Marker Pin */}
            <div
              className="w-8 h-8 rounded-full border-3 border-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform"
              style={{ backgroundColor: color }}
            >
              <MapPin className="w-4 h-4 text-white" />
            </div>

            {/* Label */}
            <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-xs">
              {permit.name}
            </div>
          </div>
        );
      })}

      {/* Controls */}
      {showControls && (
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {/* Map Type Toggle */}
          <button
            onClick={() => setMapType(mapType === 'street' ? 'satellite' : 'street')}
            className="p-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-all"
            title="Toggle map type"
          >
            <Layers className="w-5 h-5 text-gray-700" />
          </button>
          
          {/* Zoom Controls */}
          <button
            onClick={() => setZoom(Math.min(zoom + 0.2, 2))}
            className="p-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-all"
          >
            <ZoomIn className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={() => setZoom(Math.max(zoom - 0.2, 0.5))}
            className="p-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-all"
          >
            <ZoomOut className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      )}

      {/* Popup for Selected Permit */}
      {selectedPermit && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl p-6 max-w-sm z-10">
          <button
            onClick={() => setSelectedPermit(null)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
          <h3 className="text-gray-900 mb-3">{selectedPermit.name}</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Perusahaan:</span>
              <span className="text-gray-900">{selectedPermit.company}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">No. Izin:</span>
              <span className="text-gray-900">{selectedPermit.permitNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Luas Area:</span>
              <span className="text-gray-900">{selectedPermit.area} ha</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tanggal Terbit:</span>
              <span className="text-gray-900">{selectedPermit.issueDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Masa Berlaku:</span>
              <span className="text-gray-900">{selectedPermit.expiryDate}</span>
            </div>
            <div className="flex justify-between items-center mt-3">
              <span className="text-gray-600">Status:</span>
              <span
                className={`px-3 py-1 rounded-full text-xs ${
                  selectedPermit.status === 'active'
                    ? 'bg-green-100 text-green-700'
                    : selectedPermit.status === 'pending'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {selectedPermit.status === 'active' ? 'Aktif' : selectedPermit.status === 'pending' ? 'Pending' : 'Expired'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Coordinates Display */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg text-xs text-gray-600">
        Center: {center[0].toFixed(4)}, {center[1].toFixed(4)} | Zoom: {zoom.toFixed(1)}x
      </div>
    </div>
  );
}
