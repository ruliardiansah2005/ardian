import { useState } from 'react';
import { Plus, Edit2, Trash2, Building2, MapPin, FileText, X, Search } from 'lucide-react';
import type { MiningPermit } from '../App';
import MapComponent from './MapComponent';

interface AdminPanelProps {
  permits: MiningPermit[];
  onAddPermit: (permit: Omit<MiningPermit, 'id'>) => void;
  onUpdatePermit: (id: string, permit: Partial<MiningPermit>) => void;
  onDeletePermit: (id: string) => void;
}

export default function AdminPanel({ permits, onAddPermit, onUpdatePermit, onDeletePermit }: AdminPanelProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPermit, setEditingPermit] = useState<MiningPermit | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    latitude: -6.2088,
    longitude: 106.8456,
    area: 20,
    status: 'pending' as 'active' | 'pending' | 'expired',
    permitNumber: '',
    issueDate: '',
    expiryDate: ''
  });

  const handleMapClick = (lat: number, lng: number) => {
    setFormData({
      ...formData,
      latitude: lat,
      longitude: lng
    });
  };

  const handleOpenModal = (permit?: MiningPermit) => {
    if (permit) {
      setEditingPermit(permit);
      setFormData({
        name: permit.name,
        company: permit.company,
        latitude: permit.location[0],
        longitude: permit.location[1],
        area: permit.area,
        status: permit.status,
        permitNumber: permit.permitNumber,
        issueDate: permit.issueDate,
        expiryDate: permit.expiryDate
      });
    } else {
      setEditingPermit(null);
      setFormData({
        name: '',
        company: '',
        latitude: -6.2088,
        longitude: 106.8456,
        area: 20,
        status: 'pending',
        permitNumber: '',
        issueDate: '',
        expiryDate: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingPermit(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const permitData = {
      name: formData.name,
      company: formData.company,
      location: [formData.latitude, formData.longitude] as [number, number],
      area: formData.area,
      status: formData.status,
      permitNumber: formData.permitNumber,
      issueDate: formData.issueDate,
      expiryDate: formData.expiryDate
    };
    
    if (editingPermit) {
      onUpdatePermit(editingPermit.id, permitData);
    } else {
      onAddPermit(permitData);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus izin tambang ini? Data terkait di modul lain mungkin terpengaruh.')) {
      onDeletePermit(id);
    }
  };

  // Filter permits based on search
  const filteredPermits = permits.filter(permit =>
    permit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    permit.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    permit.permitNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Stats
  const activeCount = permits.filter(p => p.status === 'active').length;
  const pendingCount = permits.filter(p => p.status === 'pending').length;
  const expiredCount = permits.filter(p => p.status === 'expired').length;
  const totalArea = permits.reduce((acc, p) => acc + p.area, 0);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">Admin Panel - Manajemen Perizinan</h1>
          <p className="text-gray-600">Kelola data izin tambang, edit informasi, dan monitor status perizinan</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          Tambah Izin Baru
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Total Izin</p>
          <p className="text-3xl text-gray-900">{permits.length}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Izin Aktif</p>
          <p className="text-3xl text-gray-900">{activeCount}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Pending</p>
          <p className="text-3xl text-gray-900">{pendingCount}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Total Area</p>
          <p className="text-3xl text-gray-900">{totalArea.toFixed(1)}</p>
          <p className="text-gray-500 text-xs">Hektar</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Cari berdasarkan nama site, perusahaan, atau nomor izin..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Permits Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-gray-900">Daftar Izin Tambang ({filteredPermits.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Nama Site</th>
                <th className="px-6 py-3 text-left text-gray-600">Perusahaan</th>
                <th className="px-6 py-3 text-left text-gray-600">No. Izin</th>
                <th className="px-6 py-3 text-left text-gray-600">Lokasi</th>
                <th className="px-6 py-3 text-left text-gray-600">Luas</th>
                <th className="px-6 py-3 text-left text-gray-600">Tanggal Terbit</th>
                <th className="px-6 py-3 text-left text-gray-600">Masa Berlaku</th>
                <th className="px-6 py-3 text-left text-gray-600">Status</th>
                <th className="px-6 py-3 text-left text-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPermits.map((permit) => (
                <tr key={permit.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{permit.name}</td>
                  <td className="px-6 py-4 text-gray-600">{permit.company}</td>
                  <td className="px-6 py-4 text-gray-600">{permit.permitNumber}</td>
                  <td className="px-6 py-4 text-gray-600 text-sm">
                    {permit.location[0].toFixed(4)}, {permit.location[1].toFixed(4)}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{permit.area} ha</td>
                  <td className="px-6 py-4 text-gray-600">{permit.issueDate}</td>
                  <td className="px-6 py-4 text-gray-600">{permit.expiryDate}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        permit.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : permit.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {permit.status === 'active' ? 'Aktif' : permit.status === 'pending' ? 'Pending' : 'Expired'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenModal(permit)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(permit.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredPermits.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              {searchQuery ? 'Tidak ada data yang sesuai dengan pencarian' : 'Belum ada data izin tambang'}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-gray-900">
                {editingPermit ? 'Edit Izin Tambang' : 'Tambah Izin Tambang Baru'}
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
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Nama Site</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Site Mining Jakarta Timur A"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Nama Perusahaan</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="PT Tambang Sejahtera"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Nomor Izin</label>
                  <input
                    type="text"
                    value={formData.permitNumber}
                    onChange={(e) => setFormData({ ...formData, permitNumber: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="IUP-001/2024"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Latitude</label>
                    <input
                      type="number"
                      step="0.0001"
                      value={formData.latitude}
                      onChange={(e) => setFormData({ ...formData, latitude: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Longitude</label>
                    <input
                      type="number"
                      step="0.0001"
                      value={formData.longitude}
                      onChange={(e) => setFormData({ ...formData, longitude: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                      required
                    />
                  </div>
                </div>

                {/* Interactive Map for Location Selection */}
                <div>
                  <label className="block text-gray-700 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-green-600" />
                    Pilih Lokasi di Peta (Klik untuk pin)
                  </label>
                  <MapComponent
                    permits={[]}
                    center={[formData.latitude, formData.longitude]}
                    height="350px"
                    onMapClick={handleMapClick}
                    selectedLocation={[formData.latitude, formData.longitude]}
                    zoom={13}
                    className="mb-3"
                  />
                  <p className="text-gray-500 text-sm flex items-center gap-2">
                    <span className="inline-block w-2 h-2 bg-green-400 rounded-full"></span>
                    Klik pada peta untuk menandai lokasi. Koordinat akan terisi otomatis.
                  </p>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Luas Area: {formData.area} Hektar
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    step="0.1"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: parseFloat(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Tanggal Terbit</label>
                    <input
                      type="date"
                      value={formData.issueDate}
                      onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Masa Berlaku</label>
                    <input
                      type="date"
                      value={formData.expiryDate}
                      onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Status Izin</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'pending' | 'expired' })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="active">Aktif</option>
                    <option value="pending">Pending</option>
                    <option value="expired">Expired</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  {editingPermit ? 'Update Izin' : 'Simpan Izin'}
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