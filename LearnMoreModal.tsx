import { X, CheckCircle, Map, Satellite, Shield, TrendingUp, Database, Globe, Mail, MessageCircle } from 'lucide-react';

interface LearnMoreModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LearnMoreModal({ isOpen, onClose }: LearnMoreModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-emerald-600 p-8 rounded-t-3xl">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-all"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <h2 className="text-white mb-3 text-4xl">Tentang MineWatch EIA</h2>
          <p className="text-white/90 text-lg">Platform Komprehensif untuk Monitoring dan Assessment Lingkungan Tambang</p>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Introduction */}
          <div className="mb-8">
            <h3 className="text-gray-900 mb-4 text-2xl">Apa itu MineWatch EIA?</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              MineWatch EIA adalah platform terintegrasi berbasis GIS (Geographic Information System) yang dirancang khusus untuk 
              pemantauan, analisis, dan pelaporan dampak lingkungan dari aktivitas pertambangan perkotaan. Platform ini menggabungkan 
              teknologi pemetaan digital, data satelit real-time, dan analisis lingkungan komprehensif dalam satu ekosistem terpadu.
            </p>
          </div>

          {/* Key Features */}
          <div className="mb-8">
            <h3 className="text-gray-900 mb-6 text-2xl">Fitur Utama Platform</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-2xl border-2 border-blue-200">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mb-4">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-2">GIS-based EIA</h4>
                <p className="text-gray-600">
                  Sistem penilaian dampak lingkungan terintegrasi dengan GIS untuk analisis spasial real-time meliputi kualitas udara, 
                  air, tanah, dan tingkat kebisingan.
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-2xl border-2 border-emerald-200">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center mb-4">
                  <Satellite className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-2">Monitoring Satelit</h4>
                <p className="text-gray-600">
                  Pemantauan perubahan tutupan lahan menggunakan data satelit Sentinel-2 dan Landsat untuk deteksi dini 
                  pelanggaran dan perubahan lingkungan.
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-2xl border-2 border-purple-200">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center mb-4">
                  <Map className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-2">One Map Policy</h4>
                <p className="text-gray-600">
                  Implementasi kebijakan satu peta untuk memastikan akurasi dan konsistensi data perizinan serta pengawasan 
                  spasial terintegrasi.
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-2xl border-2 border-amber-200">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-700 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-gray-900 mb-2">NDVI Analysis</h4>
                <p className="text-gray-600">
                  Analisis indeks vegetasi (NDVI) untuk monitoring kesehatan ekosistem dan deteksi degradasi lahan 
                  akibat aktivitas pertambangan.
                </p>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-8">
            <h3 className="text-gray-900 mb-6 text-2xl">Manfaat Platform</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Monitoring Real-time</h4>
                  <p className="text-gray-600">Pemantauan kondisi lingkungan secara real-time 24/7 dengan alert otomatis untuk kondisi kritis</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Data-driven Decision</h4>
                  <p className="text-gray-600">Pengambilan keputusan berbasis data dan analisis ilmiah untuk pengelolaan lingkungan yang lebih baik</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Compliance & Reporting</h4>
                  <p className="text-gray-600">Memudahkan pemenuhan regulasi lingkungan dan pembuatan laporan compliance secara otomatis</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Transparansi & Akuntabilitas</h4>
                  <p className="text-gray-600">Meningkatkan transparansi pengelolaan tambang dan akuntabilitas terhadap masyarakat</p>
                </div>
              </div>
            </div>
          </div>

          {/* Technology */}
          <div className="mb-8">
            <h3 className="text-gray-900 mb-6 text-2xl">Teknologi yang Digunakan</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-6 border-2 border-gray-200 rounded-2xl hover:border-blue-600 transition-all">
                <Globe className="w-10 h-10 text-blue-600 mx-auto mb-3" />
                <h4 className="text-gray-900 mb-2">ESRI ArcGIS</h4>
                <p className="text-gray-600 text-sm">Platform GIS profesional untuk pemetaan dan analisis spasial</p>
              </div>

              <div className="text-center p-6 border-2 border-gray-200 rounded-2xl hover:border-emerald-600 transition-all">
                <Satellite className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
                <h4 className="text-gray-900 mb-2">Sentinel-2 & Landsat</h4>
                <p className="text-gray-600 text-sm">Data satelit resolusi tinggi untuk monitoring lingkungan</p>
              </div>

              <div className="text-center p-6 border-2 border-gray-200 rounded-2xl hover:border-purple-600 transition-all">
                <Shield className="w-10 h-10 text-purple-600 mx-auto mb-3" />
                <h4 className="text-gray-900 mb-2">Cloud Infrastructure</h4>
                <p className="text-gray-600 text-sm">Infrastruktur cloud untuk skalabilitas dan keamanan data</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-8 text-center">
            <h3 className="text-white mb-3 text-2xl font-black">Hubungi Kami</h3>
            <p className="text-white/90 mb-6 text-lg">Bergabunglah dengan puluhan instansi yang telah mempercayai MineWatch EIA</p>
            
            {/* Contact Options */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
              <a
                href="https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20dengan%20MineWatch%20EIA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white text-emerald-600 rounded-xl hover:bg-gray-100 transition-all font-bold"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              
              <a
                href="mailto:info@minewatch-eia.com?subject=Informasi%20MineWatch%20EIA&body=Halo,%20saya%20tertarik%20untuk%20mengetahui%20lebih%20lanjut%20tentang%20platform%20MineWatch%20EIA."
                className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-all font-bold"
              >
                <Mail className="w-5 h-5" />
                Email
              </a>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 transition-all font-bold"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}