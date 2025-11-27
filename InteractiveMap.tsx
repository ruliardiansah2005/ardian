import { useState, useRef, useEffect } from 'react';
import { MapPin, ZoomIn, ZoomOut, Maximize2, Layers } from 'lucide-react';
import type { MiningPermit } from '../App';

interface InteractiveMapProps {
  permits?: MiningPermit[];
  center?: [number, number];
  height?: string;
  showControls?: boolean;
  onMapClick?: (lat: number, lng: number) => void;
  selectedLocation?: [number, number];
  zoom?: number;
}

export default function InteractiveMap({ 
  permits = [], 
  center = [-6.2088, 106.8456], 
  height = '500px', 
  showControls = true,
  onMapClick,
  selectedLocation,
  zoom: initialZoom = 11
}: InteractiveMapProps) {
  const [zoomLevel, setZoomLevel] = useState(initialZoom);
  const [mapCenter, setMapCenter] = useState(center);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedPermit, setSelectedPermit] = useState<MiningPermit | null>(null);
  const [mapType, setMapType] = useState<'street' | 'satellite' | 'topo'>('street');
  const mapRef = useRef<HTMLDivElement>(null);

  const tileSize = 256;
  const maxZoom = 19;
  const minZoom = 3;

  // Convert lat/lng to tile coordinates
  const latLngToTile = (lat: number, lng: number, zoom: number) => {
    const x = ((lng + 180) / 360) * Math.pow(2, zoom);
    const y = ((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) / 2) * Math.pow(2, zoom);
    return { x, y };
  };

  // Convert tile coordinates to pixel position
  const getPixelPosition = (lat: number, lng: number) => {
    if (!mapRef.current) return { x: 0, y: 0 };
    
    const mapWidth = mapRef.current.offsetWidth;
    const mapHeight = mapRef.current.offsetHeight;
    
    const centerTile = latLngToTile(mapCenter[0], mapCenter[1], zoomLevel);
    const pointTile = latLngToTile(lat, lng, zoomLevel);
    
    const x = (pointTile.x - centerTile.x) * tileSize + mapWidth / 2;
    const y = (pointTile.y - centerTile.y) * tileSize + mapHeight / 2;
    
    return { x, y };
  };

  // Convert pixel position to lat/lng
  const pixelToLatLng = (x: number, y: number) => {
    if (!mapRef.current) return null;
    
    const mapWidth = mapRef.current.offsetWidth;
    const mapHeight = mapRef.current.offsetHeight;
    
    const centerTile = latLngToTile(mapCenter[0], mapCenter[1], zoomLevel);
    
    const tileX = centerTile.x + (x - mapWidth / 2) / tileSize;
    const tileY = centerTile.y + (y - mapHeight / 2) / tileSize;
    
    const lng = (tileX / Math.pow(2, zoomLevel)) * 360 - 180;
    const n = Math.PI - (2 * Math.PI * tileY) / Math.pow(2, zoomLevel);
    const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
    
    return { lat, lng };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (onMapClick) return; // Don't enable dragging when in pin mode
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !mapRef.current) return;
    
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    
    const moveScale = 0.0001 * Math.pow(2, 15 - zoomLevel);
    
    setMapCenter([
      mapCenter[0] - dy * moveScale,
      mapCenter[1] - dx * moveScale
    ]);
    
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMapClick = (e: React.MouseEvent) => {
    if (!onMapClick || !mapRef.current) return;
    
    const rect = mapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const coords = pixelToLatLng(x, y);
    if (coords) {
      onMapClick(coords.lat, coords.lng);
      setSelectedPermit(null);
    }
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 1, maxZoom));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 1, minZoom));
  };

  const handleFullscreen = () => {
    if (mapRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        mapRef.current.requestFullscreen();
      }
    }
  };

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'active': return '#86efac';
      case 'pending': return '#fde047';
      default: return '#fca5a5';
    }
  };

  const getTileUrl = () => {
    switch (mapType) {
      case 'satellite':
        return 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      case 'topo':
        return 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}';
      default:
        return 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
    }
  };

  // Calculate tiles to display
  const getTiles = () => {
    if (!mapRef.current) return [];
    
    const mapWidth = mapRef.current.offsetWidth;
    const mapHeight = mapRef.current.offsetHeight;
    
    const centerTile = latLngToTile(mapCenter[0], mapCenter[1], zoomLevel);
    const centerTileX = Math.floor(centerTile.x);
    const centerTileY = Math.floor(centerTile.y);
    
    const tilesX = Math.ceil(mapWidth / tileSize) + 2;
    const tilesY = Math.ceil(mapHeight / tileSize) + 2;
    
    const tiles = [];
    const startX = centerTileX - Math.floor(tilesX / 2);
    const startY = centerTileY - Math.floor(tilesY / 2);
    
    for (let x = startX; x < startX + tilesX; x++) {
      for (let y = startY; y < startY + tilesY; y++) {
        const maxTile = Math.pow(2, zoomLevel);
        if (x >= 0 && x < maxTile && y >= 0 && y < maxTile) {
          const offsetX = (x - centerTile.x) * tileSize + mapWidth / 2;
          const offsetY = (y - centerTile.y) * tileSize + mapHeight / 2;
          
          tiles.push({
            x,
            y,
            z: zoomLevel,
            offsetX,
            offsetY,
            url: getTileUrl().replace('{z}', String(zoomLevel)).replace('{x}', String(x)).replace('{y}', String(y))
          });
        }
      }
    }
    
    return tiles;
  };

  const tiles = getTiles();

  return (
    <div 
      ref={mapRef}
      className="relative rounded-xl overflow-hidden border-2 border-gray-800/20"
      style={{ height, cursor: onMapClick ? 'crosshair' : isDragging ? 'grabbing' : 'grab' }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onClick={handleMapClick}
    >
      {/* Map Tiles */}
      <div className="absolute inset-0 bg-gray-900">
        {tiles.map((tile, idx) => (
          <img
            key={`${tile.x}-${tile.y}-${tile.z}-${idx}`}
            src={tile.url}
            alt=""
            className="absolute"
            style={{
              left: tile.offsetX,
              top: tile.offsetY,
              width: tileSize,
              height: tileSize,
            }}
            draggable={false}
          />
        ))}
      </div>

      {/* Markers for permits */}
      {permits.map((permit) => {
        const pos = getPixelPosition(permit.location[0], permit.location[1]);
        const color = getMarkerColor(permit.status);
        const isVisible = pos.x > -50 && pos.x < (mapRef.current?.offsetWidth || 0) + 50 && 
                         pos.y > -50 && pos.y < (mapRef.current?.offsetHeight || 0) + 50;
        
        if (!isVisible) return null;
        
        return (
          <div
            key={permit.id}
            className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer group z-10"
            style={{ left: pos.x, top: pos.y }}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPermit(permit);
            }}
          >
            {/* Area Circle */}
            <div
              className="absolute rounded-full opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
              style={{
                backgroundColor: color,
                width: `${Math.min(permit.area * zoomLevel * 0.5, 200)}px`,
                height: `${Math.min(permit.area * zoomLevel * 0.5, 200)}px`,
                left: '50%',
                bottom: '0',
                transform: 'translate(-50%, 50%)'
              }}
            ></div>
            
            {/* Marker Pin */}
            <div
              className="relative w-10 h-10 group-hover:scale-110 transition-transform"
              style={{
                filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.4))'
              }}
            >
              <svg viewBox="0 0 24 24" fill={color} stroke="#1f2937" strokeWidth="1.5">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>

            {/* Label */}
            <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-gray-900/90 backdrop-blur-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-xs text-white pointer-events-none border border-gray-700">
              {permit.name}
            </div>
          </div>
        );
      })}

      {/* Selected Location Pin (for admin form) */}
      {selectedLocation && (
        <div
          className="absolute transform -translate-x-1/2 -translate-y-full z-20"
          style={{ 
            left: getPixelPosition(selectedLocation[0], selectedLocation[1]).x, 
            top: getPixelPosition(selectedLocation[0], selectedLocation[1]).y 
          }}
        >
          <div
            className="relative w-12 h-12 animate-bounce"
            style={{
              filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.6))'
            }}
          >
            <svg viewBox="0 0 24 24" fill="#86efac" stroke="#1f2937" strokeWidth="2">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          </div>
        </div>
      )}

      {/* Controls */}
      {showControls && (
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
          {/* Map Type Toggle */}
          <div className="bg-gray-900/90 backdrop-blur-sm rounded-lg shadow-xl border border-gray-700 overflow-hidden">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMapType('street');
              }}
              className={`w-full px-3 py-2 text-xs transition-all border-b border-gray-700 ${
                mapType === 'street' ? 'bg-green-300/20 text-green-300' : 'text-gray-300 hover:bg-gray-800'
              }`}
              title="Street Map"
            >
              Street
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMapType('satellite');
              }}
              className={`w-full px-3 py-2 text-xs transition-all border-b border-gray-700 ${
                mapType === 'satellite' ? 'bg-green-300/20 text-green-300' : 'text-gray-300 hover:bg-gray-800'
              }`}
              title="Satellite"
            >
              Satellite
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMapType('topo');
              }}
              className={`w-full px-3 py-2 text-xs transition-all ${
                mapType === 'topo' ? 'bg-green-300/20 text-green-300' : 'text-gray-300 hover:bg-gray-800'
              }`}
              title="Topographic"
            >
              Topo
            </button>
          </div>
          
          {/* Zoom Controls */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoomIn();
            }}
            className="p-3 bg-gray-900/90 backdrop-blur-sm rounded-lg shadow-xl hover:bg-gray-800 transition-all border border-gray-700"
            title="Zoom In"
          >
            <ZoomIn className="w-5 h-5 text-green-300" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoomOut();
            }}
            className="p-3 bg-gray-900/90 backdrop-blur-sm rounded-lg shadow-xl hover:bg-gray-800 transition-all border border-gray-700"
            title="Zoom Out"
          >
            <ZoomOut className="w-5 h-5 text-green-300" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleFullscreen();
            }}
            className="p-3 bg-gray-900/90 backdrop-blur-sm rounded-lg shadow-xl hover:bg-gray-800 transition-all border border-gray-700"
            title="Fullscreen"
          >
            <Maximize2 className="w-5 h-5 text-green-300" />
          </button>
        </div>
      )}

      {/* Popup for Selected Permit */}
      {selectedPermit && (
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-900/95 backdrop-blur-md rounded-xl shadow-2xl p-6 max-w-sm z-30 border-2 border-green-300/30"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPermit(null);
            }}
            className="absolute top-3 right-3 text-gray-400 hover:text-green-300 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h3 className="text-green-300 mb-3 pr-6">{selectedPermit.name}</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Perusahaan:</span>
              <span className="text-gray-200">{selectedPermit.company}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">No. Izin:</span>
              <span className="text-gray-200">{selectedPermit.permitNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Luas Area:</span>
              <span className="text-gray-200">{selectedPermit.area} ha</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Koordinat:</span>
              <span className="text-gray-200 text-xs">
                {selectedPermit.location[0].toFixed(4)}, {selectedPermit.location[1].toFixed(4)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Tanggal Terbit:</span>
              <span className="text-gray-200">{selectedPermit.issueDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Masa Berlaku:</span>
              <span className="text-gray-200">{selectedPermit.expiryDate}</span>
            </div>
            <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-700">
              <span className="text-gray-400">Status:</span>
              <span
                className={`px-3 py-1 rounded-full text-xs ${
                  selectedPermit.status === 'active'
                    ? 'bg-green-300/20 text-green-300 border border-green-300/30'
                    : selectedPermit.status === 'pending'
                    ? 'bg-yellow-300/20 text-yellow-300 border border-yellow-300/30'
                    : 'bg-red-300/20 text-red-300 border border-red-300/30'
                }`}
              >
                {selectedPermit.status === 'active' ? 'Aktif' : selectedPermit.status === 'pending' ? 'Pending' : 'Expired'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Coordinates Display */}
      <div className="absolute bottom-4 left-4 bg-gray-900/90 backdrop-blur-sm px-4 py-2 rounded-lg text-xs text-green-300 border border-gray-700">
        <div className="flex items-center gap-3">
          <span>Center: {mapCenter[0].toFixed(4)}, {mapCenter[1].toFixed(4)}</span>
          <span className="text-gray-500">|</span>
          <span>Zoom: {zoomLevel}</span>
        </div>
      </div>

      {/* Pin Mode Indicator */}
      {onMapClick && (
        <div className="absolute top-4 left-4 bg-green-300/20 backdrop-blur-sm px-4 py-2 rounded-lg text-sm text-green-300 border border-green-300/30 flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>Klik pada peta untuk menandai lokasi</span>
        </div>
      )}

      {/* ESRI Attribution */}
      <div className="absolute bottom-4 right-4 bg-gray-900/70 backdrop-blur-sm px-2 py-1 rounded text-xs text-gray-400">
        © Esri
      </div>
    </div>
  );
}
