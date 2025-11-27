import { useState } from 'react';
import { Image, Calendar, Layers, Download } from 'lucide-react';
import MapComponent from './MapComponent';
import type { MiningPermit } from '../App';

interface ImageryPageProps {
  permits: MiningPermit[];
}

export default function ImageryPage({ permits }: ImageryPageProps) {
  const [selectedDate, setSelectedDate] = useState('2024-11-25');
  const [selectedBand, setSelectedBand] = useState<'true-color' | 'false-color' | 'ndvi'>('true-color');

  const imageryDates = [
    { date: '2024-11-25', cloud: 5 },
    { date: '2024-11-15', cloud: 12 },
    { date: '2024-11-05', cloud: 8 },
    { date: '2024-10-25', cloud: 15 },
    { date: '2024-10-15', cloud: 20 },
  ];

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Citra Satelit Multitemporal</h1>
        <p className="text-gray-600">Analisis citra satelit dengan berbagai band untuk monitoring area tambang</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Map */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <h3 className="text-gray-900">Citra Satelit</h3>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg border border-blue-200">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-700">{selectedDate}</span>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>

          {/* Band Selection */}
          <div className="mb-4 flex gap-2">
            <button
              onClick={() => setSelectedBand('true-color')}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedBand === 'true-color'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              True Color
            </button>
            <button
              onClick={() => setSelectedBand('false-color')}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedBand === 'false-color'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              False Color
            </button>
            <button
              onClick={() => setSelectedBand('ndvi')}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedBand === 'ndvi'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              NDVI
            </button>
          </div>

          <MapComponent permits={permits} height="550px" zoom={12} />

          {/* Info */}
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Resolusi</p>
              <p className="text-gray-900">10m / pixel</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Cakupan Awan</p>
              <p className="text-gray-900">{imageryDates.find(d => d.date === selectedDate)?.cloud}%</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Satelit</p>
              <p className="text-gray-900">Sentinel-2</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-gray-900 mb-4">Timeline Citra</h3>
            <div className="space-y-3">
              {imageryDates.map((item) => (
                <button
                  key={item.date}
                  onClick={() => setSelectedDate(item.date)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedDate === item.date
                      ? 'bg-blue-50 border-2 border-blue-600'
                      : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-900">{item.date}</span>
                    <Image className={`w-4 h-4 ${selectedDate === item.date ? 'text-blue-600' : 'text-gray-400'}`} />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.cloud > 15 ? 'bg-red-500' : item.cloud > 10 ? 'bg-yellow-500' : 'bg-green-500'}`}
                        style={{ width: `${item.cloud * 5}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-600">{item.cloud}%</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-gray-900 mb-4">Info Band</h3>
            <div className="space-y-3 text-sm">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-blue-900 mb-1">True Color (RGB)</p>
                <p className="text-blue-700 text-xs">Warna alami seperti mata manusia</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-purple-900 mb-1">False Color (NIR)</p>
                <p className="text-purple-700 text-xs">Vegetasi tampak merah terang</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-green-900 mb-1">NDVI</p>
                <p className="text-green-700 text-xs">Indeks kesehatan vegetasi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
