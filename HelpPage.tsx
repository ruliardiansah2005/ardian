import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, BookOpen, Video, MessageCircle, FileText } from 'lucide-react';

const faqs = [
  {
    category: 'Umum',
    questions: [
      {
        q: 'Apa itu MineWatch EIA?',
        a: 'MineWatch EIA adalah platform terintegrasi berbasis GIS untuk pemantauan, analisis, dan pelaporan dampak lingkungan dari aktivitas pertambangan perkotaan. Platform ini menggabungkan teknologi pemetaan digital, data satelit real-time, dan analisis lingkungan komprehensif.'
      },
      {
        q: 'Siapa yang dapat menggunakan platform ini?',
        a: 'Platform ini dapat digunakan oleh instansi pemerintah (Dinas Lingkungan Hidup, Dinas ESDM), perusahaan tambang, konsultan lingkungan, dan masyarakat umum yang ingin memantau dampak lingkungan pertambangan.'
      },
      {
        q: 'Apakah ada biaya untuk menggunakan platform?',
        a: 'Untuk akses dasar sebagai pengguna umum adalah gratis. Untuk akses administrator dengan fitur lengkap editing dan management data, tersedia paket berlangganan. Hubungi kami untuk informasi lebih lanjut.'
      }
    ]
  },
  {
    category: 'Fitur & Penggunaan',
    questions: [
      {
        q: 'Bagaimana cara menggunakan fitur peta interaktif?',
        a: 'Gunakan mouse scroll untuk zoom in/out. Klik dan drag untuk menggeser peta. Klik pada marker untuk melihat detail lokasi tambang. Gunakan layer control untuk menampilkan/menyembunyikan berbagai overlay data.'
      },
      {
        q: 'Apa itu One Map Policy?',
        a: 'One Map Policy adalah kebijakan pemerintah untuk mengintegrasikan seluruh peta tematik dalam satu sistem koordinat yang sama. Ini memastikan tidak ada tumpang tindih data perizinan dan meningkatkan akurasi data spasial.'
      },
      {
        q: 'Bagaimana cara membaca data NDVI?',
        a: 'NDVI (Normalized Difference Vegetation Index) menunjukkan kesehatan vegetasi. Nilai mendekati 1.0 (hijau tua) menunjukkan vegetasi sehat, sementara nilai mendekati 0 atau negatif (merah/coklat) menunjukkan lahan gundul atau vegetasi tidak sehat.'
      },
      {
        q: 'Seberapa sering data satelit diperbarui?',
        a: 'Data satelit Sentinel-2 diperbarui setiap 5-10 hari tergantung pada kondisi cuaca dan tutupan awan. Data Landsat diperbarui setiap 16 hari. Sistem kami secara otomatis mengambil data terbaru yang tersedia.'
      }
    ]
  },
  {
    category: 'Environmental Impact Assessment',
    questions: [
      {
        q: 'Parameter apa saja yang dipantau dalam EIA?',
        a: 'Platform memantau 4 parameter utama: 1) Kualitas Udara (PM2.5, PM10, SO2, NO2), 2) Kualitas Air (pH, TSS, COD, BOD), 3) Tingkat Kebisingan (dB), dan 4) Kondisi Tanah (pH, kandungan logam berat).'
      },
      {
        q: 'Apa arti status Good, Warning, dan Critical?',
        a: 'Good (>75): Kondisi lingkungan baik, sesuai baku mutu. Warning (50-75): Ada parameter yang mendekati batas, perlu monitoring intensif. Critical (<50): Ada parameter yang melampaui baku mutu, tindakan perbaikan segera diperlukan.'
      },
      {
        q: 'Bagaimana cara menambah data EIA baru?',
        a: 'Hanya admin yang dapat menambah data EIA. Klik menu EIA > Tambah Report > Isi formulir dengan lengkap > Submit. Data akan tersimpan dan dapat dilihat dalam dashboard.'
      }
    ]
  },
  {
    category: 'Teknis & Troubleshooting',
    questions: [
      {
        q: 'Browser apa yang didukung?',
        a: 'Platform mendukung browser modern seperti Chrome (versi 90+), Firefox (versi 88+), Safari (versi 14+), dan Edge (versi 90+). Kami merekomendasikan menggunakan Chrome untuk performa terbaik.'
      },
      {
        q: 'Mengapa peta tidak muncul?',
        a: 'Pastikan koneksi internet Anda stabil. Coba refresh halaman (F5). Periksa apakah browser Anda memblokir JavaScript atau cookies. Jika masalah berlanjut, hubungi support kami.'
      },
      {
        q: 'Bagaimana cara export data?',
        a: 'Di setiap modul (EIA, Satellite Monitoring), terdapat tombol Export di bagian atas tabel. Klik tombol tersebut dan pilih format export (PDF, Excel, CSV). Data akan terdownload otomatis.'
      },
      {
        q: 'Lupa password, bagaimana reset?',
        a: 'Di halaman login, klik "Lupa Password?". Masukkan email terdaftar. Anda akan menerima kode reset (untuk demo, kode ditampilkan di layar). Masukkan kode dan password baru Anda.'
      }
    ]
  },
  {
    category: 'Admin & Manajemen Data',
    questions: [
      {
        q: 'Bagaimana cara mendapat akses admin?',
        a: 'Akses admin diberikan kepada instansi atau organisasi yang telah terdaftar resmi. Hubungi tim kami melalui email info@minewatch-eia.com atau WhatsApp untuk proses pendaftaran.'
      },
      {
        q: 'Apa perbedaan admin dan user biasa?',
        a: 'Admin dapat: menambah/edit/hapus data permit, EIA report, dan satellite data. User biasa hanya dapat melihat data dan menggunakan fitur visualisasi/analisis tanpa dapat mengubah data.'
      },
      {
        q: 'Bagaimana cara menghapus data yang salah?',
        a: 'Login sebagai admin > Buka modul terkait > Cari data yang ingin dihapus > Klik tombol Delete (icon trash) > Konfirmasi penghapusan. Data yang dihapus tidak dapat dikembalikan.'
      }
    ]
  }
];

const tutorials = [
  {
    title: 'Quick Start Guide',
    description: 'Panduan cepat memulai menggunakan MineWatch EIA',
    duration: '5 menit',
    type: 'video',
    icon: Video
  },
  {
    title: 'Cara Menggunakan Peta Interaktif',
    description: 'Tutorial lengkap fitur peta dan layer control',
    duration: '8 menit',
    type: 'video',
    icon: Video
  },
  {
    title: 'Memahami Data EIA',
    description: 'Penjelasan parameter dan cara membaca laporan EIA',
    duration: '10 menit',
    type: 'article',
    icon: FileText
  },
  {
    title: 'Analisis Data Satelit & NDVI',
    description: 'Panduan menginterpretasi citra satelit dan NDVI',
    duration: '12 menit',
    type: 'article',
    icon: FileText
  }
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const toggleFaq = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenFaq(openFaq === key ? null : key);
  };

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q =>
        (selectedCategory === 'Semua' || category.category === selectedCategory) &&
        (searchQuery === '' ||
          q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.a.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  })).filter(category => category.questions.length > 0);

  const categories = ['Semua', ...faqs.map(f => f.category)];

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-blue-50 rounded-full mb-4">
            <span className="text-blue-700 text-sm font-semibold">Pusat Bantuan</span>
          </div>
          <h1 className="text-5xl font-black text-gray-900 mb-4">Bagaimana Kami Dapat Membantu?</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Temukan jawaban atas pertanyaan Anda atau pelajari cara menggunakan platform MineWatch EIA
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari pertanyaan atau topik..."
              className="w-full pl-16 pr-6 py-4 border-2 border-gray-200 rounded-2xl text-lg focus:outline-none focus:border-blue-500 transition-colors shadow-lg"
            />
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white cursor-pointer hover:scale-105 transition-transform">
            <BookOpen className="w-10 h-10 mb-3" />
            <h3 className="font-bold mb-2">Dokumentasi</h3>
            <p className="text-sm text-blue-100">Panduan lengkap platform</p>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 rounded-2xl text-white cursor-pointer hover:scale-105 transition-transform">
            <Video className="w-10 h-10 mb-3" />
            <h3 className="font-bold mb-2">Video Tutorial</h3>
            <p className="text-sm text-emerald-100">Pelajari dengan video</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl text-white cursor-pointer hover:scale-105 transition-transform">
            <MessageCircle className="w-10 h-10 mb-3" />
            <h3 className="font-bold mb-2">Live Chat</h3>
            <p className="text-sm text-purple-100">Hubungi support</p>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-amber-600 p-6 rounded-2xl text-white cursor-pointer hover:scale-105 transition-transform">
            <HelpCircle className="w-10 h-10 mb-3" />
            <h3 className="font-bold mb-2">FAQ</h3>
            <p className="text-sm text-amber-100">Pertanyaan umum</p>
          </div>
        </div>

        {/* Tutorials */}
        <div className="mb-12">
          <h2 className="text-3xl font-black text-gray-900 mb-6">Tutorial & Panduan</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {tutorials.map((tutorial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                    <tutorial.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {tutorial.title}
                    </h3>
                    <p className="text-gray-600 mb-3">{tutorial.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="px-3 py-1 bg-gray-100 rounded-full font-semibold">
                        {tutorial.duration}
                      </span>
                      <span className="capitalize">{tutorial.type}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-3xl font-black text-gray-900 mb-6">Pertanyaan yang Sering Diajukan</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-6">
          {filteredFaqs.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-2xl font-black text-gray-900 mb-4">{category.category}</h3>
              <div className="space-y-3">
                {category.questions.map((faq, questionIndex) => {
                  const key = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openFaq === key;

                  return (
                    <div
                      key={questionIndex}
                      className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden hover:border-blue-600 transition-all"
                    >
                      <button
                        onClick={() => toggleFaq(categoryIndex, questionIndex)}
                        className="w-full p-6 flex items-center justify-between text-left"
                      >
                        <span className="text-lg font-bold text-gray-900 pr-4">{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-6">
                          <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still Need Help */}
        <div className="mt-16 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-black mb-4">Masih Butuh Bantuan?</h2>
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
            Tim support kami siap membantu Anda 24/7. Hubungi kami melalui email atau WhatsApp
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:info@minewatch-eia.com"
              className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold hover:bg-gray-100 transition-all"
            >
              Email Support
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-white text-white rounded-full font-bold hover:bg-white hover:text-blue-600 transition-all"
            >
              WhatsApp Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
