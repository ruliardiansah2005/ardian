import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Layers as LayersIcon, MapPin } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import eiaZonesData from '../data/eia_zones.geojson'; // Zona Dampak Lingkungan (EIA)
import zonaLindungData from '../data/zona_lindung.geojson'; // Zona Lindung

// =================================================================================================
// 🚨 PENTING: Fix ikon default Leaflet agar tidak rusak saat di-bundle.
// Ini adalah workaround yang umum untuk masalah default icon di Leaflet dengan bundlers modern.
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});
// =================================================================================================
import type { MiningPermit, CustomPolygonData } from '@root-types';
import type { GeoJsonObject } from 'geojson';
// =================================================================================================
// Interfaces untuk Data yang Digunakan di MapComponent
// Anda bisa memindahkan ini ke file terpisah (misal `src/types.ts`) jika ingin.
// =================================================================================================

export interface MiningPermit {
  id: string;
  name: string;
  company: string;
  location: [number, number]; // [latitude, longitude]
  area: number; // in hectares, digunakan untuk radius lingkaran
  status: 'active' | 'pending' | 'revoked';
}

export interface CustomPolygonData {
  id: string;
  name: string;
  geojson: GeoJSON.GeoJSON; // Menggunakan tipe GeoJSON yang lebih spesifik
  style?: L.PathOptions; // Opsional untuk styling poligon kustom
}

interface MapComponentProps {
  permits?: MiningPermit[];
  center?: [number, number]; // Koordinat tengah peta, [latitude, longitude]
  height?: string; // Tinggi komponen peta (contoh: '500px', '100vh')
  zoom?: number; // Level zoom default peta
  onMapClick?: (lat: number, lng: number) => void; // Callback saat peta diklik
  selectedLocation?: [number, number]; // Lokasi marker yang dipilih
  className?: string; // Class Tailwind CSS tambahan untuk kontainer peta
  customPolygons?: CustomPolygonData[]; // Data poligon yang dapat ditambahkan secara dinamis
}

// =================================================================================================
// Komponen Peta Utama
// =================================================================================================

export default function MapComponent({
  permits = [],
  center = [-6.2088, 106.8456], // Default ke Jakarta
  height = '500px',
  zoom = 11,
  onMapClick,
  selectedLocation,
  className = '',
  customPolygons = [],
}: MapComponentProps) {
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentBaseLayerType, setCurrentBaseLayerType] = useState<'street' | 'satellite' | 'topo' | 'googleHybrid'>('street');
  const [showLayerMenu, setShowLayerMenu] = useState(false);

  // useRef untuk menyimpan referensi layer dasar dan overlay agar tidak dibuat ulang
  const baseLayersRef = useRef<Record<string, L.TileLayer | L.GridLayer>>({});
  const overlayLayersRef = useRef<Record<string, L.LayerGroup | L.GeoJSON | L.TileLayer>>({});

  // useRef untuk menyimpan referensi marker permit
  const markersRef = useRef<L.Layer[]>([]);
  const selectedMarkerRef = useRef<L.Marker | null>(null);

  // ===============================================================================================
  // useEffect: Inisialisasi Peta
  // Dijalankan hanya sekali saat komponen pertama kali dirender
  // ===============================================================================================
  useEffect(() => {
    if (!mapContainerRef.current) return; // Pastikan elemen DOM sudah ada

    // Jika instance peta sudah ada, jangan buat lagi
    if (mapInstanceRef.current) return;

    // Buat instance peta Leaflet
    const map = L.map(mapContainerRef.current, {
      center,
      zoom,
      zoomControl: true, // Tampilkan kontrol zoom
      scrollWheelZoom: true, // Aktifkan zoom dengan scroll roda mouse
      doubleClickZoom: true, // Aktifkan zoom dengan double click
      touchZoom: true, // Aktifkan zoom dengan sentuhan pada perangkat mobile
    });

    // Definisikan berbagai base layer
    const baseLayers: Record<string, L.TileLayer | L.GridLayer> = {
      street: L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        { attribution: "© OpenStreetMap", maxZoom: 19 }
      ),
      satellite: L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        { attribution: "© Esri", maxZoom: 19 }
      ),
      topo: L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
        { attribution: "© Esri", maxZoom: 19 }
      ),
      // Jika ingin Google Maps, Anda perlu menginstal plugin seperti 'leaflet.gridlayer.googlemutant'
      // dan menginisialisasinya di sini. Contoh:
      // googleHybrid: (L as any).gridLayer.googleMutant({
      //   type: 'hybrid', // street, satellite, terrain, hybrid
      //   maxZoom: 20,
      //   // key: 'YOUR_GOOGLE_MAPS_API_KEY_HERE', // Jika tidak diset secara global di <script> tag
      //   attribution: '© Google',
      // }),
    };

    // Tambahkan layer 'street' sebagai default ke peta
    baseLayers.street.addTo(map);
    baseLayersRef.current = baseLayers; // Simpan referensi base layers
    mapInstanceRef.current = map; // Simpan instance peta

    // Tambahkan event listener untuk klik peta jika `onMapClick` disediakan
    if (onMapClick) {
      map.on("click", e => onMapClick(e.latlng.lat, e.latlng.lng));
    }

    // Fungsi cleanup saat komponen di-unmount
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove(); // Hapus peta dari DOM
        mapInstanceRef.current = null;
      }
    };
  }, [center, zoom, onMapClick]); // Dependencies untuk useEffect ini

  // ===============================================================================================
  // useEffect: Update Markers Izin (Permits)
  // Dijalankan setiap kali prop `permits` berubah
  // ===============================================================================================
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Hapus semua marker sebelumnya
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    // Tambahkan marker dan lingkaran untuk setiap izin
    permits.forEach(permit => {
      const color =
        permit.status === "active" ? "#86efac" : // Hijau muda
        permit.status === "pending" ? "#fde047" : // Kuning
        "#fca5a5"; // Merah muda

      const borderColor =
        permit.status === "active" ? "#22c55e" : // Hijau tua
        permit.status === "pending" ? "#eab308" : // Kuning tua
        "#ef4444"; // Merah tua

      // Buat marker kustom
      const marker = L.marker(permit.location as L.LatLngExpression, {
        icon: L.divIcon({
          html: `
            <svg width="40" height="52" viewBox="0 0 40 52">
              <path d="M20 0C9 0 1 8 1 19C1 32 20 52 20 52C20 52 39 32 39 19C39 8 31 0 20 0Z"
                fill="${color}" stroke="${borderColor}" stroke-width="2" />
            </svg>
          `,
          className: "custom-marker", // Untuk styling CSS tambahan
          iconSize: [40, 52],
          iconAnchor: [20, 52], // Titik jangkar ikon
        }),
      }).addTo(map);

      // Buat lingkaran yang menunjukkan area izin
      const circle = L.circle(permit.location as L.LatLngExpression, {
        color: borderColor,
        fillColor: color,
        fillOpacity: 0.2,
        radius: permit.area * 50, // Konversi hektar ke meter, asumsi 1 ha = 50 meter radius
      }).addTo(map);

      // Tambahkan popup ke marker
      marker.bindPopup(`
        <div style="padding:8px">
          <strong>${permit.name}</strong><br/>
          ${permit.company}<br/>
          ${permit.area} ha<br/>
          Status: ${permit.status}
        </div>
      `);

      markersRef.current.push(marker, circle); // Simpan referensi marker dan lingkaran
    });
  }, [permits]); // Dependencies: dijalankan saat `permits` berubah

  // ===============================================================================================
  // useEffect: Handle Lokasi Terpilih (Selected Location)
  // Dijalankan setiap kali prop `selectedLocation` berubah
  // ===============================================================================================
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedLocation) return;

    selectedMarkerRef.current?.remove(); // Hapus marker yang dipilih sebelumnya

    // Buat marker kustom untuk lokasi yang dipilih dengan animasi
    const marker = L.marker(selectedLocation as L.LatLngExpression, {
      icon: L.divIcon({
        html: `<div style="animation:bounce 1s infinite;">
          <svg width="48" height="62" viewBox="0 0 40 52" fill="#4ade80" stroke="#059669" stroke-width="3">
            <path d="M20 0C9 0 1 8 1 19C1 32 20 52 20 52C20 52 39 32 39 19C39 8 31 0 20 0Z" />
          </svg>
        </div>`,
        className: "selected-marker",
        iconSize: [48, 62],
        iconAnchor: [24, 62],
      }),
    }).addTo(map);

    selectedMarkerRef.current = marker; // Simpan referensi marker yang dipilih
    map.setView(selectedLocation, map.getZoom()); // Pindahkan peta ke lokasi terpilih
  }, [selectedLocation]); // Dependencies: dijalankan saat `selectedLocation` berubah

  // ===============================================================================================
  // useEffect: Render Poligon Kustom
  // Dijalankan setiap kali prop `customPolygons` berubah
  // ===============================================================================================
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Hapus poligon kustom sebelumnya dari overlayLayersRef jika ada
    if (overlayLayersRef.current['customPolygons']) {
        overlayLayersRef.current['customPolygons'].remove();
        delete overlayLayersRef.current['customPolygons'];
    }

    if (customPolygons.length > 0) {
      const geoJsonLayer = L.geoJSON(undefined, {
        style: (feature) => {
          const defaultStyle: L.PathOptions = {
            color: '#3388ff',
            weight: 3,
            opacity: 0.8,
            fillColor: '#3388ff',
            fillOpacity: 0.3,
          };
          // Pastikan 'feature' adalah GeoJSON.Feature sebelum mengakses properties
          const featureWithProperties = feature as GeoJSON.Feature; 
          const customStyle = customPolygons.find((p: CustomPolygonData) => p.id === featureWithProperties?.properties?.id)?.style;
          return { ...defaultStyle, ...customStyle };
        },
        onEachFeature: (feature, layer) => {
          // Pastikan 'feature' adalah GeoJSON.Feature sebelum mengakses properties
          const featureWithProperties = feature as GeoJSON.Feature;
          const polygonData = customPolygons.find((p: CustomPolygonData) => p.id === featureWithProperties?.properties?.id);
          if (polygonData) {
            layer.bindPopup(`<strong>${polygonData.name}</strong>`);
          }
        },
      });

      // Tambahkan setiap poligon kustom ke layer GeoJSON
      customPolygons.forEach((polygon: CustomPolygonData) => {
        // Gabungkan properties yang ada dengan ID untuk identifikasi
        // Pastikan polygon.geojson adalah tipe GeoJSON.Feature sebelum mencoba mengakses properties
        const existingProperties = (polygon.geojson as GeoJSON.Feature)?.properties || {};
        const featureWithId: GeoJSON.Feature = {
          type: 'Feature', // Pastikan ini adalah Feature
          geometry: polygon.geojson as GeoJSON.Geometry, // Asumsikan geojson adalah geometry
          properties: {
            ...existingProperties,
            id: polygon.id // Tambahkan ID ke properti
          }
        };
        geoJsonLayer.addData(featureWithId);
      });
      
      geoJsonLayer.addTo(map);
      overlayLayersRef.current['customPolygons'] = geoJsonLayer; // Simpan referensi layer GeoJSON
    }

  }, [customPolygons]); // Dependencies: dijalankan saat `customPolygons` berubah

  // ===============================================================================================
  // Fungsi: Mengganti Base Layer Peta
  // ===============================================================================================
  const switchBaseLayer = (type: 'street' | 'satellite' | 'topo' | 'googleHybrid') => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Hapus base layer yang sedang aktif dari peta
    const currentActiveBaseLayer = baseLayersRef.current[currentBaseLayerType];
    if (currentActiveBaseLayer && map.hasLayer(currentActiveBaseLayer)) {
      map.removeLayer(currentActiveBaseLayer);
    }
    
    // Tambahkan base layer baru ke peta
    const newBaseLayer = baseLayersRef.current[type];
    if (newBaseLayer) {
      newBaseLayer.addTo(map);
      setCurrentBaseLayerType(type); // Update tipe base layer yang aktif
    }
    setShowLayerMenu(false); // Tutup menu layer
  };

  // ===============================================================================================
  // Fungsi: Mengaktifkan/Menonaktifkan Overlay Layer
  // ===============================================================================================
  const toggleOverlayLayer = (layerId: string, layerContent: L.Layer | ((map: L.Map) => L.Layer)) => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (overlayLayersRef.current[layerId]) {
      // Jika layer sudah ada (aktif), hapus dari peta dan dari referensi
      overlayLayersRef.current[layerId].remove();
      delete overlayLayersRef.current[layerId];
    } else {
      // Jika layer belum ada (tidak aktif), tambahkan ke peta dan simpan referensi
      let newLayer: L.Layer;
      if (typeof layerContent === 'function') {
        newLayer = layerContent(map); // Panggil fungsi untuk mendapatkan layer jika `layerContent` adalah fungsi
      } else {
        newLayer = layerContent;
      }
      newLayer.addTo(map);
      // Simpan referensi layer, pastikan tipenya sesuai
      overlayLayersRef.current[layerId] = newLayer as L.LayerGroup | L.GeoJSON | L.TileLayer;
    }
  };

  // ===============================================================================================
  // Fungsi: Toggle Fullscreen Peta
  // ===============================================================================================
  const toggleFullscreen = () => {
    setIsFullscreen(v => !v);
    // InvalidateSize diperlukan agar peta menyesuaikan ukurannya setelah perubahan CSS
    setTimeout(() => mapInstanceRef.current?.invalidateSize(), 300);
  };

  // Label untuk tampilan tombol base layer
  const label = currentBaseLayerType === "street"
    ? "Street Map"
    : currentBaseLayerType === "satellite"
    ? "Satellite"
    : currentBaseLayerType === "topo"
    ? "Topographic"
    : "Google Hybrid"; // Default label jika tipe tidak dikenal (atau untuk googleHybrid)

  // ===============================================================================================
  // Render Komponen
  // ===============================================================================================
  return (
    <div className={`relative ${className}`}>
      <div
        ref={mapContainerRef}
        style={{
          height: isFullscreen ? "100vh" : height,
          width: isFullscreen ? "100vw" : "100%",
          position: isFullscreen ? "fixed" : "relative",
          top: 0,
          left: 0,
          zIndex: isFullscreen ? 2000 : "auto", // zIndex tinggi untuk fullscreen
        }}
        className="border rounded-2xl overflow-hidden"
      />

      {/* Kontrol Peta: Layer Switcher & Fullscreen */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-[2100]"> {/* zIndex lebih tinggi dari peta */}

        <div className="relative">
          <button
            onClick={() => setShowLayerMenu(s => !s)}
            className="px-3 py-2 bg-white rounded shadow flex gap-2 items-center"
          >
            <LayersIcon className="w-4 h-4" />
            {label}
          </button>

          {showLayerMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded shadow border overflow-hidden">
              <h4 className="px-3 py-2 text-sm font-semibold text-gray-700 bg-gray-50 border-b">Base Layers</h4>
              <button 
                onClick={() => switchBaseLayer("street")} 
                className={`w-full px-3 py-2 text-left hover:bg-gray-100 ${currentBaseLayerType === 'street' ? 'bg-blue-100 font-medium' : ''}`}
              >
                Street
              </button>
              <button 
                onClick={() => switchBaseLayer("satellite")} 
                className={`w-full px-3 py-2 text-left hover:bg-gray-100 ${currentBaseLayerType === 'satellite' ? 'bg-blue-100 font-medium' : ''}`}
              >
                Satellite
              </button>
              <button 
                onClick={() => switchBaseLayer("topo")} 
                className={`w-full px-3 py-2 text-left hover:bg-gray-100 ${currentBaseLayerType === 'topo' ? 'bg-blue-100 font-medium' : ''}`}
              >
                Topographic
              </button>
              {/* Tombol untuk Google Hybrid, uncomment jika diaktifkan */}
              {/*
              <button 
                onClick={() => switchBaseLayer("googleHybrid")} 
                className={`w-full px-3 py-2 text-left hover:bg-gray-100 ${currentBaseLayerType === 'googleHybrid' ? 'bg-blue-100 font-medium' : ''}`}
              >
                Google Hybrid
              </button>
              */}

              <h4 className="px-3 py-2 text-sm font-semibold text-gray-700 bg-gray-50 border-t border-b mt-2">Overlay Layers</h4>
              
              {/* 1. Overlay: Zona Dampak Lingkungan (EIA) dari GeoJSON lokal */}
              <button 
                onClick={() => toggleOverlayLayer(
                  'eiaZones', 
                  L.geoJSON(
                    eiaZonesData as GeoJSON.GeoJsonObject, // Cast ke GeoJsonObject
                    { 
                      style: (feature) => {
                        // Contoh styling berdasarkan properti 'impact'
                        const impact = feature?.properties?.impact;
                        return {
                          color: impact === 'High' ? 'red' : 'purple',
                          weight: 2,
                          fillOpacity: 0.2,
                          fillColor: impact === 'High' ? 'red' : 'purple'
                        };
                      },
                      onEachFeature: (feature, layer) => {
                          if (feature.properties && feature.properties.name) {
                              layer.bindPopup(`<strong>${feature.properties.name}</strong><br/>Dampak: ${feature.properties.impact}`);
                          }
                      }
                    }
                  )
                )} 
                className={`w-full px-3 py-2 text-left hover:bg-gray-100 ${overlayLayersRef.current['eiaZones'] ? 'bg-green-100 font-medium' : ''}`}
              >
                Zona Dampak Lingkungan (EIA)
              </button>

              {/* 2. Overlay: Zona Lindung dari GeoJSON lokal */}
              <button 
                onClick={() => toggleOverlayLayer(
                  'zonaLindung', 
                  L.geoJSON(
                    zonaLindungData as GeoJSON.GeoJsonObject, // Cast ke GeoJsonObject
                    {
                      style: (feature) => {
                        // Contoh styling berdasarkan properti 'status'
                        const status = feature?.properties?.status;
                        return {
                          color: status === 'Dilindungi Penuh' ? 'darkgreen' : 'lime',
                          weight: 3,
                          fillOpacity: 0.3,
                          fillColor: status === 'Dilindungi Penuh' ? 'darkgreen' : 'lime'
                        };
                      },
                      onEachFeature: (feature, layer) => {
                        if (feature.properties) {
                          layer.bindPopup(`
                            <strong>${feature.properties.name}</strong><br/>
                            Kategori: ${feature.properties.category}<br/>
                            Status: ${feature.properties.status}
                          `);
                        }
                      }
                    }
                  )
                )} 
                className={`w-full px-3 py-2 text-left hover:bg-gray-100 ${overlayLayersRef.current['zonaLindung'] ? 'bg-green-100 font-medium' : ''}`}
              >
                Zona Lindung
              </button>

              {/* 3. Overlay: Tutupan Lahan dari layanan WMS */}
              <button 
                onClick={() => toggleOverlayLayer(
                  'tutupanLahan', 
                  (map) => L.tileLayer.wms('https://your-geoserver.com/geoserver/wms?', { // Ganti dengan URL WMS Anda
                    layers: 'your_workspace:tutupan_lahan_layer', // Ganti dengan nama layer WMS Anda
                    format: 'image/png', 
                    transparent: true,
                    attribution: 'Tutupan Lahan (WMS)'
                  })
                )} 
                className={`w-full px-3 py-2 text-left hover:bg-gray-100 ${overlayLayersRef.current['tutupanLahan'] ? 'bg-green-100 font-medium' : ''}`}
              >
                Tutupan Lahan
              </button>
              
              {/* Overlay: Area Izin (One Map Policy) dari layanan WMS */}
              {/* Ini bisa menampilkan poligon area izin dari GIS Server */}
              <button 
                onClick={() => toggleOverlayLayer(
                  'permitsArea', 
                  (map) => L.tileLayer.wms('https://your-geoserver.com/geoserver/wms?', { // Ganti dengan URL WMS Anda
                    layers: 'your_workspace:mining_permit_boundaries', // Ganti dengan nama layer WMS Anda
                    format: 'image/png', 
                    transparent: true,
                    attribution: 'Area Izin (One Map)'
                  })
                )} 
                className={`w-full px-3 py-2 text-left hover:bg-gray-100 ${overlayLayersRef.current['permitsArea'] ? 'bg-green-100 font-medium' : ''}`}
              >
                Area Izin (One Map Policy)
              </button>

              {/* Overlay: Poligon Kustom dari Admin (dari prop `customPolygons`) */}
              {/* Tombol ini akan mengaktifkan/menonaktifkan layer GeoJSON yang dibuat dari prop */}
              {customPolygons.length > 0 && (
                <button 
                  onClick={() => toggleOverlayLayer(
                    'customPolygons', 
                    // Fungsi ini akan membuat ulang layer GeoJSON dari customPolygons setiap kali di-toggle
                    (map) => {
                       const geoJsonLayer = L.geoJSON(undefined, {
                         style: (feature) => {
                           const defaultStyle: L.PathOptions = { color: '#3388ff', weight: 3, opacity: 0.8, fillColor: '#3388ff', fillOpacity: 0.3 };
                           const featureWithProperties = feature as GeoJSON.Feature; // Cast feature
                           const customStyle = customPolygons.find((p: CustomPolygonData) => p.id === featureWithProperties?.properties?.id)?.style;
                           return { ...defaultStyle, ...customStyle };
                         },
                         onEachFeature: (feature, layer) => {
                           const featureWithProperties = feature as GeoJSON.Feature; // Cast feature
                           const polygonData = customPolygons.find((p: CustomPolygonData) => p.id === featureWithProperties?.properties?.id);
                           if (polygonData) { layer.bindPopup(`<strong>${polygonData.name}</strong>`); }
                         },
                       });
                       customPolygons.forEach((polygon: CustomPolygonData) => {
                          const existingProperties = (polygon.geojson as GeoJSON.Feature)?.properties || {};
                          const featureWithId: GeoJSON.Feature = {
                            type: 'Feature',
                            geometry: polygon.geojson as GeoJSON.Geometry,
                            properties: { ...existingProperties, id: polygon.id }
                          };
                          geoJsonLayer.addData(featureWithId);
                       });
                       return geoJsonLayer;
                    }
                  )} 
                  className={`w-full px-3 py-2 text-left hover:bg-gray-100 ${overlayLayersRef.current['customPolygons'] ? 'bg-green-100 font-medium' : ''}`}
                >
                  Poligon Kustom Admin
                </button>
              )}
            </div>
          )}
        </div>

        {/* Tombol Fullscreen */}
        <button onClick={toggleFullscreen} className="p-2 bg-white rounded shadow">
          {isFullscreen ? <Minimize2 /> : <Maximize2 />}
        </button>
      </div>

      {/* Indikator "Klik peta untuk memilih lokasi" */}
      {onMapClick && (
        <div className="absolute top-4 left-4 z-[2100] px-3 py-2 bg-emerald-50 rounded shadow flex gap-2 items-center text-emerald-800">
          <MapPin className="w-4 h-4 text-emerald-600 animate-pulse" />
          Klik peta untuk memilih lokasi
        </div>
      )}

      {/* Inline styles untuk animasi jika tidak menggunakan Tailwind JIT/config kustom */}
      <style>{`
        /* Pastikan background transparent untuk ikon kustom */
        .custom-marker, .selected-marker { background: transparent !important; }
        
        /* Keyframes untuk animasi bouncing marker */
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}