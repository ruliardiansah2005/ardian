import { AlertCircle, CheckCircle, Clock, TrendingUp, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import type { MiningPermit, EIAReport, SatelliteData } from '../App';
import MapComponent from './MapComponent';

interface DashboardProps {
  permits: MiningPermit[];
  eiaReports: EIAReport[];
  satelliteData: SatelliteData[];
}

export default function Dashboard({ permits, eiaReports, satelliteData }: DashboardProps) {
  const activePermits = permits.filter(p => p.status === 'active').length;
  const pendingPermits = permits.filter(p => p.status === 'pending').length;
  const criticalEIA = eiaReports.filter(r => r.status === 'critical').length;
  const warningEIA = eiaReports.filter(r => r.status === 'warning').length;

  // Data untuk chart EIA
  const eiaChartData = eiaReports.map(report => ({
    name: report.permitName.split(' ').slice(0, 3).join(' '),
    'Kualitas Udara': report.airQuality,
    'Kualitas Air': report.waterQuality,
    'Tingkat Kebisingan': report.noiseLevel,
    'Kondisi Tanah': report.soilCondition,
  }));

  // Data untuk pie chart status
  const statusData = [
    { name: 'Aktif', value: activePermits },
    { name: 'Pending', value: pendingPermits },
    { name: 'Expired', value: permits.filter(p => p.status === 'expired').length },
  ];

  const COLORS = ['#86efac', '#fde047', '#fca5a5'];

  // Calculate average land cover change
  const avgChange = satelliteData.reduce((acc, s) => acc + s.changeDetection, 0) / satelliteData.length;

  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 via-green-50/30 to-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-gray-900 mb-2 bg-gradient-to-r from-gray-900 to-green-900 bg-clip-text text-transparent">Dashboard Monitoring Mining Urban</h1>
        <p className="text-gray-600">Overview pengawasan tambang perkotaan secara real-time</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="glass rounded-2xl shadow-elegant-lg p-6 border border-gray-200/50 hover:shadow-elegant-xl transition-all duration-300 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <span className="text-green-600 text-sm flex items-center gap-1 font-medium">
              <TrendingUp className="w-4 h-4" />
              +5%
            </span>
          </div>
          <p className="text-gray-500 text-sm mb-1">Izin Aktif</p>
          <p className="text-4xl text-gray-900">{activePermits}</p>
        </div>

        <div className="glass rounded-2xl shadow-elegant-lg p-6 border border-gray-200/50 hover:shadow-elegant-xl transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Clock className="w-7 h-7 text-white" />
            </div>
            <span className="text-yellow-600 text-sm font-medium">Pending</span>
          </div>
          <p className="text-gray-500 text-sm mb-1">Menunggu Verifikasi</p>
          <p className="text-4xl text-gray-900">{pendingPermits}</p>
        </div>

        <div className="glass rounded-2xl shadow-elegant-lg p-6 border border-gray-200/50 hover:shadow-elegant-xl transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-red-400 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg">
              <AlertCircle className="w-7 h-7 text-white" />
            </div>
            <span className="text-red-600 text-sm font-medium">Alert</span>
          </div>
          <p className="text-gray-500 text-sm mb-1">EIA Warning/Critical</p>
          <p className="text-4xl text-gray-900">{warningEIA + criticalEIA}</p>
        </div>

        <div className="glass rounded-2xl shadow-elegant-lg p-6 border border-gray-200/50 hover:shadow-elegant-xl transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
              <TrendingDown className="w-7 h-7 text-white" />
            </div>
            <span className={`text-sm flex items-center gap-1 font-medium ${avgChange < 0 ? 'text-red-600' : 'text-green-600'}`}>
              {avgChange < 0 ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
              {Math.abs(avgChange).toFixed(1)}%
            </span>
          </div>
          <p className="text-gray-500 text-sm mb-1">Perubahan Tutupan Lahan</p>
          <p className="text-4xl text-gray-900">{avgChange > 0 ? '+' : ''}{avgChange.toFixed(1)}%</p>
        </div>
      </div>

      {/* Map and Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Map */}
        <div className="lg:col-span-2 glass rounded-2xl shadow-elegant-lg p-6 border border-gray-200/50 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <h3 className="text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-2 h-6 bg-gradient-to-b from-green-400 to-emerald-500 rounded-full"></div>
            Peta Lokasi Tambang
          </h3>
          <MapComponent permits={permits} height="450px" zoom={11} />
        </div>

        {/* Pie Chart */}
        <div className="glass rounded-2xl shadow-elegant-lg p-6 border border-gray-200/50 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <h3 className="text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-2 h-6 bg-gradient-to-b from-green-400 to-emerald-500 rounded-full"></div>
            Status Perizinan
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between text-sm p-3 bg-green-50 rounded-xl border border-green-100">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <span className="text-gray-700 font-medium">Aktif</span>
              </div>
              <span className="text-gray-900">{activePermits} site</span>
            </div>
            <div className="flex items-center justify-between text-sm p-3 bg-yellow-50 rounded-xl border border-yellow-100">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
                <span className="text-gray-700 font-medium">Pending</span>
              </div>
              <span className="text-gray-900">{pendingPermits} site</span>
            </div>
          </div>
        </div>
      </div>

      {/* EIA Bar Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 mb-8">
        <h3 className="text-gray-900 mb-4">Analisis Environmental Impact Assessment (EIA)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={eiaChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Kualitas Udara" fill="#3b82f6" />
            <Bar dataKey="Kualitas Air" fill="#10b981" />
            <Bar dataKey="Tingkat Kebisingan" fill="#f59e0b" />
            <Bar dataKey="Kondisi Tanah" fill="#8b5cf6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <h3 className="text-gray-900 mb-4">Alert & Notifikasi Terkini</h3>
        <div className="space-y-3">
          {satelliteData
            .filter(s => s.alerts.length > 0)
            .map((data) => (
              <div key={data.id} className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-gray-900 mb-1">{data.location}</p>
                  <p className="text-gray-600 text-sm">{data.alerts.join(', ')}</p>
                  <p className="text-gray-500 text-xs mt-1">{data.captureDate}</p>
                </div>
              </div>
            ))}
          {eiaReports
            .filter(r => r.status === 'warning' || r.status === 'critical')
            .map((report) => (
              <div
                key={report.id}
                className={`flex items-start gap-3 p-4 rounded-lg border ${
                  report.status === 'critical'
                    ? 'bg-red-50 border-red-200'
                    : 'bg-yellow-50 border-yellow-200'
                }`}
              >
                <AlertCircle
                  className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                    report.status === 'critical' ? 'text-red-600' : 'text-yellow-600'
                  }`}
                />
                <div className="flex-1">
                  <p className="text-gray-900 mb-1">{report.permitName} - EIA Assessment</p>
                  <p className="text-gray-600 text-sm">{report.notes}</p>
                  <p className="text-gray-500 text-xs mt-1">Score: {report.overallScore}/100 - {report.assessmentDate}</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}