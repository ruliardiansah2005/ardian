import { Map, Layers, FileCheck, Shield, Download, Share2, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import type { MiningPermit } from '../App';
import MapComponent from './MapComponent';

interface OneMapPolicyProps {
  permits: MiningPermit[];
}

export default function OneMapPolicy({ permits }: OneMapPolicyProps) {
  const [showLandUse, setShowLandUse] = useState(false);
  const [showPermitZones, setShowPermitZones] = useState(true);
  const [showProtectedZones, setShowProtectedZones] = useState(false);

  const handleExport = () => {
    alert('Export data spasial akan diproses. Format: Shapefile, GeoJSON, KML');
  };

  const handleShare = () => {
    alert('Link sharing untuk akses publik akan dibuat');
  };

  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 via-green-50/30 to-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">One Map Policy</h1>
        <p className="text-gray-600">Integrasi peta tunggal untuk akurasi data perizinan dan pengawasan spasial</p>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Map className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Total Peta Terintegrasi</p>
          <p className="text-3xl text-gray-900">{permits.length}</p>
          <p className="text-gray-500 text-xs mt-1">Layer peta aktif</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FileCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Data Terverifikasi</p>
          <p className="text-3xl text-gray-900">{permits.filter(p => p.status === 'active').length}</p>
          <p className="text-gray-500 text-xs mt-1">Izin valid</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Layers className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Total Area</p>
          <p className="text-3xl text-gray-900">{permits.reduce((acc, p) => acc + p.area, 0).toFixed(1)}</p>
          <p className="text-gray-500 text-xs mt-1">Hektar</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Akurasi Spasial</p>
          <p className="text-3xl text-gray-900">98.5%</p>
          <p className="text-gray-500 text-xs mt-1">Terverifikasi</p>
        </div>
      </div>

      {/* Main Map */}
      <div className="glass rounded-2xl shadow-elegant-lg border border-gray-200/50 overflow-hidden mb-8 animate-fade-in">
        <div className="p-6 border-b border-gray-200/50 flex items-center justify-between">
          <div>
            <h2 className="text-gray-900 mb-1 flex items-center gap-2">
              <div className="w-2 h-6 bg-gradient-to-b from-green-400 to-emerald-500 rounded-full"></div>
              Peta Terpadu Mining Urban
            </h2>
            <p className="text-gray-600 text-sm">Implementasi One Map Policy dengan layer terintegrasi</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              Export Data
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl hover:shadow-lg transition-all duration-300"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>
        <div className="p-6">
          {/* Layer Controls */}
          <div className="mb-6 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-lg border border-gray-200">
            <h3 className="text-gray-900 mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600" />
              Layer Controls
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {/* Layer 1: Tutupan Lahan */}
              <button
                onClick={() => setShowLandUse(!showLandUse)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  showLandUse
                    ? 'border-amber-500 bg-amber-50 shadow-md'
                    : 'border-gray-200 bg-white hover:border-amber-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded"></div>
                    <span className="text-gray-900 font-medium">Tutupan Lahan</span>
                  </div>
                  {showLandUse ? (
                    <Eye className="w-5 h-5 text-amber-600" />
                  ) : (
                    <EyeOff className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <p className="text-xs text-gray-600 text-left">
                  {showLandUse ? 'Layer aktif - Klik untuk sembunyikan' : 'Klik untuk tampilkan'}
                </p>
              </button>

              {/* Layer 2: Zona Izin Tambang */}
              <button
                onClick={() => setShowPermitZones(!showPermitZones)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  showPermitZones
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 bg-white hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gradient-to-br from-blue-400 to-cyan-500 rounded"></div>
                    <span className="text-gray-900 font-medium">Zona Izin</span>
                  </div>
                  {showPermitZones ? (
                    <Eye className="w-5 h-5 text-blue-600" />
                  ) : (
                    <EyeOff className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <p className="text-xs text-gray-600 text-left">
                  {showPermitZones ? 'Layer aktif - Klik untuk sembunyikan' : 'Klik untuk tampilkan'}
                </p>
              </button>

              {/* Layer 3: Zona Lindung */}
              <button
                onClick={() => setShowProtectedZones(!showProtectedZones)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  showProtectedZones
                    ? 'border-emerald-500 bg-emerald-50 shadow-md'
                    : 'border-gray-200 bg-white hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gradient-to-br from-emerald-400 to-green-600 rounded"></div>
                    <span className="text-gray-900 font-medium">Zona Lindung</span>
                  </div>
                  {showProtectedZones ? (
                    <Eye className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <EyeOff className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <p className="text-xs text-gray-600 text-left">
                  {showProtectedZones ? 'Layer aktif - Klik untuk sembunyikan' : 'Klik untuk tampilkan'}
                </p>
              </button>
            </div>
          </div>

          {/* Map with Overlays */}
          <div className="relative">
            <MapComponent permits={permits} height="600px" zoom={11} />
            
            {/* Overlay Canvas for Layers */}
            <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden">
              {/* Tutupan Lahan Layer */}
              {showLandUse && (
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                  {/* Hutan/Vegetasi - Hijau */}
                  <polygon
                    points="100,150 200,120 280,160 350,140 320,220 250,240 180,210 120,190"
                    fill="rgba(34, 197, 94, 0.3)"
                    stroke="rgba(34, 197, 94, 0.6)"
                    strokeWidth="2"
                  />
                  <text x="200" y="180" fill="#15803d" fontSize="12" fontWeight="600">Hutan Kota</text>

                  {/* Pemukiman - Abu-abu */}
                  <polygon
                    points="400,180 520,160 580,200 560,280 480,300 420,260"
                    fill="rgba(107, 114, 128, 0.3)"
                    stroke="rgba(107, 114, 128, 0.6)"
                    strokeWidth="2"
                  />
                  <text x="480" y="230" fill="#374151" fontSize="12" fontWeight="600">Pemukiman</text>

                  {/* Lahan Terbuka - Coklat */}
                  <polygon
                    points="150,320 280,300 340,360 300,420 220,440 160,390"
                    fill="rgba(217, 119, 6, 0.3)"
                    stroke="rgba(217, 119, 6, 0.6)"
                    strokeWidth="2"
                  />
                  <text x="240" y="370" fill="#92400e" fontSize="12" fontWeight="600">Lahan Terbuka</text>

                  {/* Industri - Ungu */}
                  <polygon
                    points="450,340 550,320 610,380 580,440 500,460 440,410"
                    fill="rgba(168, 85, 247, 0.3)"
                    stroke="rgba(168, 85, 247, 0.6)"
                    strokeWidth="2"
                  />
                  <text x="510" y="390" fill="#6b21a8" fontSize="12" fontWeight="600">Kawasan Industri</text>
                </svg>
              )}

              {/* Zona Izin Tambang Layer */}
              {showPermitZones && (
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 2 }}>
                  {permits.slice(0, 4).map((permit, index) => {
                    const baseX = 150 + (index % 2) * 350;
                    const baseY = 180 + Math.floor(index / 2) * 280;
                    const size = Math.min(permit.area * 1.5, 100);
                    
                    return (
                      <g key={permit.id}>
                        <rect
                          x={baseX}
                          y={baseY}
                          width={size}
                          height={size}
                          fill="rgba(59, 130, 246, 0.15)"
                          stroke="rgba(59, 130, 246, 0.7)"
                          strokeWidth="2"
                          strokeDasharray="5,5"
                        />
                        <text
                          x={baseX + size / 2}
                          y={baseY - 8}
                          fill="#1e40af"
                          fontSize="11"
                          fontWeight="600"
                          textAnchor="middle"
                        >
                          {permit.permitNumber}
                        </text>
                        <text
                          x={baseX + size / 2}
                          y={baseY + size / 2}
                          fill="#1e40af"
                          fontSize="10"
                          textAnchor="middle"
                        >
                          {permit.area} ha
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}

              {/* Zona Lindung Layer */}
              {showProtectedZones && (
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 3 }}>
                  {/* Kawasan Konservasi 1 */}
                  <circle
                    cx="250"
                    cy="200"
                    r="80"
                    fill="rgba(16, 185, 129, 0.2)"
                    stroke="rgba(16, 185, 129, 0.8)"
                    strokeWidth="3"
                    strokeDasharray="10,5"
                  />
                  <text x="250" y="200" fill="#047857" fontSize="12" fontWeight="700" textAnchor="middle">
                    ZONA LINDUNG
                  </text>
                  <text x="250" y="218" fill="#047857" fontSize="10" textAnchor="middle">
                    Kawasan Konservasi
                  </text>

                  {/* Kawasan Konservasi 2 */}
                  <circle
                    cx="520"
                    cy="360"
                    r="70"
                    fill="rgba(16, 185, 129, 0.2)"
                    stroke="rgba(16, 185, 129, 0.8)"
                    strokeWidth="3"
                    strokeDasharray="10,5"
                  />
                  <text x="520" y="360" fill="#047857" fontSize="12" fontWeight="700" textAnchor="middle">
                    ZONA LINDUNG
                  </text>
                  <text x="520" y="378" fill="#047857" fontSize="10" textAnchor="middle">
                    Hutan Lindung
                  </text>

                  {/* Buffer Zone */}
                  <path
                    d="M 100,450 Q 350,420 600,460"
                    fill="none"
                    stroke="rgba(5, 150, 105, 0.6)"
                    strokeWidth="40"
                    opacity="0.3"
                  />
                  <text x="350" y="445" fill="#065f46" fontSize="11" fontWeight="600" textAnchor="middle">
                    Buffer Zone - 500m
                  </text>
                </svg>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Information Grid */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* One Map Policy Info */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4">Tentang One Map Policy</h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">Integrasi Data Nasional</h4>
                <p className="text-gray-600 text-sm">
                  Semua data perizinan terintegrasi dengan sistem nasional untuk mencegah tumpang tindih izin
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Map className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">Akurasi Spasial Tinggi</h4>
                <p className="text-gray-600 text-sm">
                  Menggunakan koordinat referensi Indonesia 2013 (SRGI 2013) untuk akurasi maksimal
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Layers className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">Multi-Layer Terintegrasi</h4>
                <p className="text-gray-600 text-sm">
                  Integrasi dengan layer batas administrasi, tata ruang, hutan, dan kawasan strategis
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileCheck className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">Verifikasi Real-time</h4>
                <p className="text-gray-600 text-sm">
                  Sistem verifikasi otomatis untuk memastikan kepatuhan terhadap regulasi spasial
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Permits List */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4">Daftar Perizinan</h3>
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {permits.map((permit) => (
              <div key={permit.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-gray-900">{permit.name}</h4>
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      permit.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : permit.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {permit.status === 'active' ? 'Aktif' : permit.status === 'pending' ? 'Pending' : 'Expired'}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{permit.company}</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-500">No. Izin:</span>
                    <p className="text-gray-900">{permit.permitNumber}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Luas:</span>
                    <p className="text-gray-900">{permit.area} ha</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Terbit:</span>
                    <p className="text-gray-900">{permit.issueDate}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Berlaku s/d:</span>
                    <p className="text-gray-900">{permit.expiryDate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <h3 className="text-gray-900 mb-4">Legend Peta</h3>
        
        {/* Status Izin */}
        <div className="mb-6">
          <h4 className="text-gray-700 mb-3 text-sm font-semibold">Status Perizinan</h4>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-green-500 bg-green-500/20 rounded"></div>
              <div>
                <p className="text-gray-900 text-sm">Izin Aktif</p>
                <p className="text-gray-500 text-xs">Status operasional</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-yellow-500 bg-yellow-500/20 rounded"></div>
              <div>
                <p className="text-gray-900 text-sm">Pending</p>
                <p className="text-gray-500 text-xs">Menunggu verifikasi</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-red-500 bg-red-500/20 rounded"></div>
              <div>
                <p className="text-gray-900 text-sm">Expired</p>
                <p className="text-gray-500 text-xs">Masa berlaku habis</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full"></div>
              <div>
                <p className="text-gray-900 text-sm">Marker Lokasi</p>
                <p className="text-gray-500 text-xs">Titik koordinat site</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tutupan Lahan */}
        <div className="mb-6">
          <h4 className="text-gray-700 mb-3 text-sm font-semibold">Tutupan Lahan</h4>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-green-600 bg-green-500/30 rounded"></div>
              <div>
                <p className="text-gray-900 text-sm">Hutan Kota</p>
                <p className="text-gray-500 text-xs">Vegetasi hijau</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-gray-600 bg-gray-500/30 rounded"></div>
              <div>
                <p className="text-gray-900 text-sm">Pemukiman</p>
                <p className="text-gray-500 text-xs">Kawasan urban</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-orange-600 bg-orange-500/30 rounded"></div>
              <div>
                <p className="text-gray-900 text-sm">Lahan Terbuka</p>
                <p className="text-gray-500 text-xs">Tanah kosong</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-purple-600 bg-purple-500/30 rounded"></div>
              <div>
                <p className="text-gray-900 text-sm">Industri</p>
                <p className="text-gray-500 text-xs">Kawasan pabrik</p>
              </div>
            </div>
          </div>
        </div>

        {/* Zona Khusus */}
        <div>
          <h4 className="text-gray-700 mb-3 text-sm font-semibold">Zona Khusus</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-blue-600 bg-blue-500/15 rounded" style={{ borderStyle: 'dashed' }}></div>
              <div>
                <p className="text-gray-900 text-sm">Zona Izin Tambang</p>
                <p className="text-gray-500 text-xs">Area berizin</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-emerald-700 bg-emerald-500/20 rounded-full" style={{ borderStyle: 'dashed' }}></div>
              <div>
                <p className="text-gray-900 text-sm">Zona Lindung</p>
                <p className="text-gray-500 text-xs">Area konservasi</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-emerald-600/30 rounded"></div>
              <div>
                <p className="text-gray-900 text-sm">Buffer Zone</p>
                <p className="text-gray-500 text-xs">Zona penyangga 500m</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}