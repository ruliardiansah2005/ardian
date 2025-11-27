import { useState } from 'react';
import { Plus, Edit2, Trash2, FileText, AlertCircle, CheckCircle, AlertTriangle, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import type { EIAReport, MiningPermit } from '../App';

interface EIAModuleProps {
  reports: EIAReport[];
  permits: MiningPermit[];
  onAddReport: (report: Omit<EIAReport, 'id'>) => void;
  onUpdateReport: (id: string, report: Partial<EIAReport>) => void;
  onDeleteReport: (id: string) => void;
}

export default function EIAModule({ reports, permits, onAddReport, onUpdateReport, onDeleteReport }: EIAModuleProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReport, setEditingReport] = useState<EIAReport | null>(null);
  const [formData, setFormData] = useState({
    permitId: '',
    assessmentDate: new Date().toISOString().split('T')[0],
    airQuality: 75,
    waterQuality: 75,
    noiseLevel: 75,
    soilCondition: 75,
    notes: ''
  });

  const handleOpenModal = (report?: EIAReport) => {
    if (report) {
      setEditingReport(report);
      setFormData({
        permitId: report.permitId,
        assessmentDate: report.assessmentDate,
        airQuality: report.airQuality,
        waterQuality: report.waterQuality,
        noiseLevel: report.noiseLevel,
        soilCondition: report.soilCondition,
        notes: report.notes
      });
    } else {
      setEditingReport(null);
      setFormData({
        permitId: '',
        assessmentDate: new Date().toISOString().split('T')[0],
        airQuality: 75,
        waterQuality: 75,
        noiseLevel: 75,
        soilCondition: 75,
        notes: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingReport(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const overallScore = Math.round(
      (formData.airQuality + formData.waterQuality + formData.noiseLevel + formData.soilCondition) / 4
    );
    
    let status: 'good' | 'warning' | 'critical' = 'good';
    if (overallScore < 50) status = 'critical';
    else if (overallScore < 70) status = 'warning';

    const permit = permits.find(p => p.id === formData.permitId);
    
    if (editingReport) {
      onUpdateReport(editingReport.id, {
        ...formData,
        permitName: permit?.name || editingReport.permitName,
        overallScore,
        status
      });
    } else {
      onAddReport({
        ...formData,
        permitName: permit?.name || 'Unknown',
        overallScore,
        status
      });
    }
    
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus laporan EIA ini?')) {
      onDeleteReport(id);
    }
  };

  // Data untuk radar chart
  const getRadarData = (report: EIAReport) => [
    { subject: 'Kualitas Udara', value: report.airQuality },
    { subject: 'Kualitas Air', value: report.waterQuality },
    { subject: 'Kebisingan', value: report.noiseLevel },
    { subject: 'Kondisi Tanah', value: report.soilCondition },
  ];

  // Stats
  const avgScore = reports.length > 0
    ? Math.round(reports.reduce((acc, r) => acc + r.overallScore, 0) / reports.length)
    : 0;
  const goodReports = reports.filter(r => r.status === 'good').length;
  const warningReports = reports.filter(r => r.status === 'warning').length;
  const criticalReports = reports.filter(r => r.status === 'critical').length;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">Environmental Impact Assessment (EIA)</h1>
          <p className="text-gray-600">Manajemen dan monitoring dampak lingkungan berbasis GIS</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          Tambah Laporan EIA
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
          <p className="text-gray-600 text-sm mb-1">Total Laporan</p>
          <p className="text-3xl text-gray-900">{reports.length}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Status Baik</p>
          <p className="text-3xl text-gray-900">{goodReports}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Perlu Perhatian</p>
          <p className="text-3xl text-gray-900">{warningReports}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Status Kritis</p>
          <p className="text-3xl text-gray-900">{criticalReports}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Trend Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4">Trend Skor EIA</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={reports.map(r => ({
              name: r.permitName.split(' ').slice(0, 3).join(' '),
              'Skor Keseluruhan': r.overallScore,
              'Kualitas Udara': r.airQuality,
              'Kualitas Air': r.waterQuality,
            }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Skor Keseluruhan" stroke="#8b5cf6" strokeWidth={2} />
              <Line type="monotone" dataKey="Kualitas Udara" stroke="#3b82f6" />
              <Line type="monotone" dataKey="Kualitas Air" stroke="#10b981" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart for Latest Report */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4">Analisis Multi-Dimensi (Laporan Terbaru)</h3>
          {reports.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={getRadarData(reports[reports.length - 1])}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis domain={[0, 100]} />
                <Radar name="Skor" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-gray-400">
              Belum ada data laporan
            </div>
          )}
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-gray-900">Daftar Laporan EIA</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Lokasi</th>
                <th className="px-6 py-3 text-left text-gray-600">Tanggal</th>
                <th className="px-6 py-3 text-left text-gray-600">Kualitas Udara</th>
                <th className="px-6 py-3 text-left text-gray-600">Kualitas Air</th>
                <th className="px-6 py-3 text-left text-gray-600">Kebisingan</th>
                <th className="px-6 py-3 text-left text-gray-600">Kondisi Tanah</th>
                <th className="px-6 py-3 text-left text-gray-600">Skor</th>
                <th className="px-6 py-3 text-left text-gray-600">Status</th>
                <th className="px-6 py-3 text-left text-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{report.permitName}</td>
                  <td className="px-6 py-4 text-gray-600">{report.assessmentDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500"
                          style={{ width: `${report.airQuality}%` }}
                        />
                      </div>
                      <span className="text-gray-600 text-sm">{report.airQuality}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500"
                          style={{ width: `${report.waterQuality}%` }}
                        />
                      </div>
                      <span className="text-gray-600 text-sm">{report.waterQuality}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-yellow-500"
                          style={{ width: `${report.noiseLevel}%` }}
                        />
                      </div>
                      <span className="text-gray-600 text-sm">{report.noiseLevel}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-purple-500"
                          style={{ width: `${report.soilCondition}%` }}
                        />
                      </div>
                      <span className="text-gray-600 text-sm">{report.soilCondition}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{report.overallScore}/100</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        report.status === 'good'
                          ? 'bg-green-100 text-green-700'
                          : report.status === 'warning'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {report.status === 'good' ? 'Baik' : report.status === 'warning' ? 'Warning' : 'Kritis'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenModal(report)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(report.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-gray-900">
                {editingReport ? 'Edit Laporan EIA' : 'Tambah Laporan EIA Baru'}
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
                  <label className="block text-gray-700 mb-2">Tanggal Assessment</label>
                  <input
                    type="date"
                    value={formData.assessmentDate}
                    onChange={(e) => setFormData({ ...formData, assessmentDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Kualitas Udara: {formData.airQuality}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.airQuality}
                    onChange={(e) => setFormData({ ...formData, airQuality: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Kualitas Air: {formData.waterQuality}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.waterQuality}
                    onChange={(e) => setFormData({ ...formData, waterQuality: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Tingkat Kebisingan: {formData.noiseLevel}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.noiseLevel}
                    onChange={(e) => setFormData({ ...formData, noiseLevel: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Kondisi Tanah: {formData.soilCondition}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.soilCondition}
                    onChange={(e) => setFormData({ ...formData, soilCondition: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Catatan</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Tambahkan catatan atau observasi..."
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  {editingReport ? 'Update Laporan' : 'Simpan Laporan'}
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
