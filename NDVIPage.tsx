import { useState } from 'react';
import { Leaf, TrendingUp, TrendingDown, Download } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import MapComponent from './MapComponent';
import type { MiningPermit } from '../App';

interface NDVIPageProps {
  permits: MiningPermit[];
}

export default function NDVIPage({ permits }: NDVIPageProps) {
  const ndviTrendData = [
    { month: 'Jan', ndvi: 0.65 },
    { month: 'Feb', ndvi: 0.68 },
    { month: 'Mar', ndvi: 0.72 },
    { month: 'Apr', ndvi: 0.70 },
    { month: 'Mei', ndvi: 0.64 },
    { month: 'Jun', ndvi: 0.60 },
    { month: 'Jul', ndvi: 0.58 },
    { month: 'Agu', ndvi: 0.62 },
    { month: 'Sep', ndvi: 0.66 },
    { month: 'Okt', ndvi: 0.69 },
    { month: 'Nov', ndvi: 0.71 },
  ];

  const currentNDVI = 0.71;
  const change = 0.06;

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">NDVI - Vegetation Index</h1>
        <p className="text-gray-600">Normalized Difference Vegetation Index untuk monitoring kesehatan vegetasi</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <Leaf className="w-10 h-10 text-green-600" />
            <span className="text-green-600 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              +{change.toFixed(2)}
            </span>
          </div>
          <p className="text-gray-600 text-sm mb-1">NDVI Saat Ini</p>
          <p className="text-4xl text-gray-900">{currentNDVI.toFixed(2)}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Leaf className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Tutupan Vegetasi</p>
          <p className="text-4xl text-gray-900">71%</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Area Kritis</p>
          <p className="text-4xl text-gray-900">2</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Peta NDVI</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <MapComponent permits={permits} height="500px" zoom={12} />
          
          {/* NDVI Scale */}
          <div className="mt-4 p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-700 mb-2">Skala NDVI</p>
            <div className="h-4 rounded-lg" style={{
              background: 'linear-gradient(to right, #dc2626, #eab308, #84cc16, #22c55e, #059669)'
            }}></div>
            <div className="flex justify-between mt-2 text-xs text-gray-600">
              <span>-1.0 (Air/Tanah)</span>
              <span>0.0 (Rendah)</span>
              <span>0.5 (Sedang)</span>
              <span>1.0 (Tinggi)</span>
            </div>
          </div>
        </div>

        {/* Trend Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4">Trend NDVI 2024</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={ndviTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 1]} />
              <Tooltip />
              <Line type="monotone" dataKey="ndvi" stroke="#22c55e" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>

          <div className="mt-6 space-y-3">
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-700">Vegetasi Sehat (&gt;0.6): 85%</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-sm text-yellow-700">Vegetasi Sedang (0.3-0.6): 12%</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg border border-red-200">
              <p className="text-sm text-red-700">Vegetasi Rendah (&lt;0.3): 3%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}