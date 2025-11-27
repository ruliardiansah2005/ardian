import { useState } from 'react';
import { Map, Layers, Download } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import MapComponent from './MapComponent';
import type { MiningPermit } from '../App';

interface LandUsePageProps {
  permits: MiningPermit[];
}

export default function LandUsePage({ permits }: LandUsePageProps) {
  const [selectedPermit, setSelectedPermit] = useState<MiningPermit | null>(permits[0] || null);

  const landUseData = [
    { name: 'Hutan', value: 35, color: '#22c55e' },
    { name: 'Pertanian', value: 25, color: '#eab308' },
    { name: 'Pemukiman', value: 20, color: '#ef4444' },
    { name: 'Area Tambang', value: 15, color: '#8b5cf6' },
    { name: 'Lainnya', value: 5, color: '#6b7280' },
  ];

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Peta Penggunaan Lahan</h1>
        <p className="text-gray-600">Analisis klasifikasi penggunaan lahan berbasis citra satelit</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 flex items-center gap-2">
              <Map className="w-5 h-5 text-blue-600" />
              Klasifikasi Penggunaan Lahan
            </h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <MapComponent permits={permits} height="500px" zoom={12} />
        </div>

        {/* Statistics */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-gray-900 mb-4">Distribusi Lahan</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={landUseData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  dataKey="value"
                >
                  {landUseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-gray-900 mb-4">Legend</h3>
            <div className="space-y-3">
              {landUseData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }}></div>
                    <span className="text-gray-700">{item.name}</span>
                  </div>
                  <span className="text-gray-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
