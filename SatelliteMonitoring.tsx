import { useState } from 'react';
import { Satellite, Plus, Edit2, Trash2, AlertTriangle, TrendingDown, TrendingUp, X } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { SatelliteData, MiningPermit } from '../App';

interface SatelliteMonitoringProps {
  data: SatelliteData[];
  permits: MiningPermit[];
  onAddData: (data: Omit<SatelliteData, 'id'>) => void;
  onUpdateData: (id: string, data: Partial<SatelliteData>) => void;
  onDeleteData: (id: string) => void;
  UserRole: UserRole;
}

export default function SatelliteMonitoring({ data, permits, onAddData, onUpdateData, onDeleteData }: SatelliteMonitoringProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<SatelliteData | null>(null);
  const [selectedSite, setSelectedSite] = useState<SatelliteData | null>(data[0] || null);
  const [formData, setFormData] = useState({
    permitId: '',
    captureDate: new Date().toISOString().split('T')[0],
    vegetation: 40,
    bareLand: 35,
    water: 15,
    urban: 10,
    changeDetection: 0,
    alerts: [] as string[]
  });

  const handleOpenModal = (item?: SatelliteData) => {
    if (item) {
      setEditingData(item);
      setFormData({
        permitId: item.permitId,
        captureDate: item.captureDate,
        vegetation: item.landCover.vegetation,
        bareLand: item.landCover.bareLand,
        water: item.landCover.water,
        urban: item.landCover.urban,
        changeDetection: item.changeDetection,
        alerts: item.alerts
      });
    } else {
      setEditingData(null);
      setFormData({
        permitId: '',
        captureDate: new Date().toISOString().split('T')[0],
        vegetation: 40,
        bareLand: 35,
        water: 15,
        urban: 10,
        changeDetection: 0,
        alerts: []
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const permit = permits.find(p => p.id === formData.permitId);
    const newData = {
      permitId: formData.permitId,
      location: permit?.name || 'Unknown',
      captureDate: formData.captureDate,
      landCover: {
        vegetation: formData.vegetation,
        bareLand: formData.bareLand,
        water: formData.water,
        urban: formData.urban
      },
      changeDetection: formData.changeDetection,
      alerts: formData.alerts
    };
    
    if (editingData) {
      onUpdateData(editingData.id, newData);
    } else {
      onAddData(newData);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus data satelit ini?')) {
      onDeleteData(id);
      if (selectedSite?.id === id && data.length > 0) {
        setSelectedSite(data[0]);
      }
    }
  };

  const handleAddAlert = () => {
    const alert = prompt('Masukkan alert:');
    if (alert) {
      setFormData({
        ...formData,
        alerts: [...formData.alerts, alert]
      });
    }
  };

  const handleRemoveAlert = (index: number) => {
    setFormData({
      ...formData,
      alerts: formData.alerts.filter((_, i) => i !== index)
    });
  };

  // Stats
  const totalAlerts = data.reduce((acc, d) => acc + d.alerts.length, 0);
  const avgChange = data.reduce((acc, d) => acc + d.changeDetection, 0) / data.length;
  const sitesWithAlerts = data.filter(d => d.alerts.length > 0).length;

  // Land cover colors
  const LAND_COVER_COLORS = ['#10b981', '#a16207', '#3b82f6', '#6b7280'];

  // Comparison chart data
  const comparisonData = data.map(d => ({
    name: d.location.split(' ').slice(0, 3).join(' '),
    Vegetasi: d.landCover.vegetation,
    'Lahan Terbuka': d.landCover.bareLand,
    Air: d.landCover.water,
    Urban: d.landCover.urban
  }));

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">Pemantauan Satelit Real-time</h1>
          <p className="text-gray-600">Monitoring perubahan tutupan lahan dengan teknologi satelit</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          Tambah Data Satelit
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Satellite className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Site Terpantau</p>
          <p className="text-3xl text-gray-900">{data.length}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Total Alert</p>
          <p className="text-3xl text-gray-900">{totalAlerts}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              {avgChange < 0 ? (
                <TrendingDown className="w-6 h-6 text-yellow-600" />
              ) : (
                <TrendingUp className="w-6 h-6 text-green-600" />
              )}
            </div>
            <span className={`text-sm ${avgChange < 0 ? 'text-red-600' : 'text-green-600'}`}>
              {avgChange > 0 ? '+' : ''}{avgChange.toFixed(1)}%
            </span>
          </div>
          <p className="text-gray-600 text-sm mb-1">Perubahan Rata-rata</p>
          <p className="text-3xl text-gray-900">{Math.abs(avgChange).toFixed(1)}%</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Site dengan Alert</p>
          <p className="text-3xl text-gray-900">{sitesWithAlerts}</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Site List */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4">Daftar Site</h3>
          <div className="space-y-2">
            {data.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedSite(item)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedSite?.id === item.id
                    ? 'bg-blue-50 border-blue-300'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="text-gray-900">{item.location}</p>
                  {item.alerts.length > 0 && (
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                      {item.alerts.length}
                    </span>
                  )}
                </div>
                <p className="text-gray-500 text-xs mb-2">{item.captureDate}</p>
                <div className="flex items-center gap-2">
                  <span className={`text-sm ${item.changeDetection < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {item.changeDetection > 0 ? '+' : ''}{item.changeDetection}% perubahan
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Site Details */}
        {selectedSite && (
          <div className="lg:col-span-2 space-y-6">
            {/* Satellite Image */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">{selectedSite.location}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleOpenModal(selectedSite)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(selectedSite.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden border border-gray-200 mb-4">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1589519160732-57fc498494f8?w=800&q=80"
                  alt="Satellite View"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Tanggal Capture</p>
                  <p className="text-gray-900">{selectedSite.captureDate}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-1">Perubahan Terdeteksi</p>
                  <p className={`${selectedSite.changeDetection < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {selectedSite.changeDetection > 0 ? '+' : ''}{selectedSite.changeDetection}%
                  </p>
                </div>
              </div>
            </div>

            {/* Land Cover Analysis */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <h3 className="text-gray-900 mb-4">Analisis Tutupan Lahan</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Pie Chart */}
                <div>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Vegetasi', value: selectedSite.landCover.vegetation },
                          { name: 'Lahan Terbuka', value: selectedSite.landCover.bareLand },
                          { name: 'Air', value: selectedSite.landCover.water },
                          { name: 'Urban', value: selectedSite.landCover.urban },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {LAND_COVER_COLORS.map((color, index) => (
                          <Cell key={`cell-${index}`} fill={color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Legend & Values */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-green-500"></div>
                      <span className="text-gray-600">Vegetasi</span>
                    </div>
                    <span className="text-gray-900">{selectedSite.landCover.vegetation}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-yellow-600"></div>
                      <span className="text-gray-600">Lahan Terbuka</span>
                    </div>
                    <span className="text-gray-900">{selectedSite.landCover.bareLand}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-blue-500"></div>
                      <span className="text-gray-600">Air</span>
                    </div>
                    <span className="text-gray-900">{selectedSite.landCover.water}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-gray-500"></div>
                      <span className="text-gray-600">Urban</span>
                    </div>
                    <span className="text-gray-900">{selectedSite.landCover.urban}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Alerts */}
            {selectedSite.alerts.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h3 className="text-gray-900 mb-4">Alert & Peringatan</h3>
                <div className="space-y-2">
                  {selectedSite.alerts.map((alert, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <p className="flex-1 text-gray-900">{alert}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Comparison Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <h3 className="text-gray-900 mb-4">Perbandingan Tutupan Lahan Antar Site</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Vegetasi" fill="#10b981" />
            <Bar dataKey="Lahan Terbuka" fill="#a16207" />
            <Bar dataKey="Air" fill="#3b82f6" />
            <Bar dataKey="Urban" fill="#6b7280" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-gray-900">
                {editingData ? 'Edit Data Satelit' : 'Tambah Data Satelit Baru'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Lokasi Tambang</label>
                  <select
                    value={formData.permitId}
                    onChange={(e) => setFormData({ ...formData, permitId: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Pilih lokasi...</option>
                    {permits.map((permit) => (
                      <option key={permit.id} value={permit.id}>
                        {permit.name} - {permit.company}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Tanggal Capture</label>
                  <input
                    type="date"
                    value={formData.captureDate}
                    onChange={(e) => setFormData({ ...formData, captureDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-gray-700 mb-3">Tutupan Lahan (%)</p>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-gray-600 text-sm mb-1">
                        Vegetasi: {formData.vegetation}%
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={formData.vegetation}
                        onChange={(e) => setFormData({ ...formData, vegetation: parseInt(e.target.value) })}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm mb-1">
                        Lahan Terbuka: {formData.bareLand}%
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={formData.bareLand}
                        onChange={(e) => setFormData({ ...formData, bareLand: parseInt(e.target.value) })}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm mb-1">
                        Air: {formData.water}%
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={formData.water}
                        onChange={(e) => setFormData({ ...formData, water: parseInt(e.target.value) })}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm mb-1">
                        Urban: {formData.urban}%
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={formData.urban}
                        onChange={(e) => setFormData({ ...formData, urban: parseInt(e.target.value) })}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Perubahan Terdeteksi (%): {formData.changeDetection}
                  </label>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={formData.changeDetection}
                    onChange={(e) => setFormData({ ...formData, changeDetection: parseInt(e.target.value) })}
                    className="w-full"
                  />
                  <p className="text-gray-500 text-sm mt-1">
                    Nilai negatif = penurunan, positif = peningkatan
                  </p>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Alert & Peringatan</label>
                  <div className="space-y-2 mb-2">
                    {formData.alerts.map((alert, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded">
                        <span className="flex-1 text-gray-900 text-sm">{alert}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveAlert(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleAddAlert}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    + Tambah Alert
                  </button>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  {editingData ? 'Update Data' : 'Simpan Data'}
                </button>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
