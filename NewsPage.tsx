import { Calendar, Tag, ArrowRight, TrendingUp, Clock, User } from 'lucide-react';

const newsArticles = [
  {
    id: '1',
    title: 'Implementasi One Map Policy untuk Transparansi Perizinan Tambang Urban',
    excerpt: 'Pemerintah meluncurkan sistem peta tunggal untuk mencegah tumpang tindih izin dan meningkatkan transparansi dalam pengelolaan pertambangan perkotaan.',
    content: 'Dalam upaya meningkatkan transparansi dan efisiensi pengelolaan pertambangan, pemerintah telah mengimplementasikan One Map Policy secara penuh. Sistem ini memungkinkan integrasi data spasial dari berbagai instansi dalam satu platform terpadu.',
    category: 'Kebijakan',
    date: '25 November 2025',
    author: 'Tim Redaksi',
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=1200&q=80',
    tags: ['One Map', 'Kebijakan', 'Transparansi']
  },
  {
    id: '2',
    title: 'Teknologi Satelit Sentinel-2 Deteksi Perubahan Tutupan Lahan Real-time',
    excerpt: 'Sistem monitoring menggunakan citra satelit resolusi tinggi mampu mendeteksi perubahan tutupan lahan dengan akurasi hingga 98.5%.',
    content: 'Platform MineWatch EIA kini dilengkapi dengan teknologi analisis citra satelit Sentinel-2 yang dapat mendeteksi perubahan tutupan lahan secara otomatis. Sistem ini memberikan alert real-time ketika terdeteksi aktivitas yang mencurigakan.',
    category: 'Teknologi',
    date: '23 November 2025',
    author: 'Dr. Ahmad Hidayat',
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80',
    tags: ['Satelit', 'Teknologi', 'Monitoring']
  },
  {
    id: '3',
    title: 'Peningkatan Standar EIA untuk Mining Urban di Jakarta',
    excerpt: 'Standar baru Environmental Impact Assessment untuk pertambangan perkotaan resmi diterapkan mulai tahun 2025.',
    content: 'Pemerintah Provinsi DKI Jakarta menetapkan standar baru untuk penilaian dampak lingkungan pertambangan urban. Standar ini mencakup parameter yang lebih komprehensif termasuk analisis kualitas udara PM2.5, kualitas air limbah, dan tingkat kebisingan.',
    category: 'Regulasi',
    date: '20 November 2025',
    author: 'Dinas Lingkungan Hidup DKI',
    image: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=1200&q=80',
    tags: ['EIA', 'Regulasi', 'Jakarta']
  },
  {
    id: '4',
    title: 'Sukses Monitoring 150+ Site Tambang dengan Akurasi 98.5%',
    excerpt: 'Platform MineWatch EIA telah berhasil memonitor lebih dari 150 lokasi tambang urban dengan tingkat akurasi data yang sangat tinggi.',
    content: 'Setelah 2 tahun implementasi, platform MineWatch EIA mencatat pencapaian signifikan dengan berhasil memonitor 150+ site tambang secara real-time dengan akurasi data spasial mencapai 98.5%.',
    category: 'Pencapaian',
    date: '18 November 2025',
    author: 'Tim MineWatch EIA',
    image: 'https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200&q=80',
    tags: ['Monitoring', 'Achievement', 'Data']
  },
  {
    id: '5',
    title: 'Workshop Pelatihan GIS untuk Petugas Monitoring Lingkungan',
    excerpt: 'MineWatch EIA menyelenggarakan workshop pelatihan penggunaan sistem GIS untuk petugas monitoring lingkungan dari berbagai instansi.',
    content: 'Workshop yang diselenggarakan selama 3 hari ini diikuti oleh 50+ petugas dari Dinas Lingkungan Hidup, Dinas ESDM, dan perusahaan tambang. Materi meliputi penggunaan platform, analisis data spasial, dan pembuatan laporan.',
    category: 'Event',
    date: '15 November 2025',
    author: 'Tim Training',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80',
    tags: ['Workshop', 'Training', 'GIS']
  },
  {
    id: '6',
    title: 'Integrasi Data NDVI untuk Analisis Kesehatan Vegetasi',
    excerpt: 'Fitur baru analisis NDVI memungkinkan monitoring kesehatan vegetasi di sekitar area pertambangan secara otomatis.',
    content: 'Update terbaru platform menambahkan fitur analisis Normalized Difference Vegetation Index (NDVI) yang dapat mendeteksi perubahan kesehatan vegetasi. Sistem memberikan alert otomatis jika terdeteksi degradasi vegetasi di area monitoring.',
    category: 'Feature Update',
    date: '12 November 2025',
    author: 'Dev Team',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&q=80',
    tags: ['NDVI', 'Update', 'Vegetasi']
  }
];

export default function NewsPage() {
  return (
    <div className="min-h-screen p-6 md:p-8 bg-gray-50">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-block px-4 py-1.5 bg-blue-50 rounded-full mb-3">
            <span className="text-blue-700 text-sm font-semibold">Update Terbaru</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 mb-3">Berita & Artikel</h1>
          <p className="text-lg text-gray-600">
            Informasi terkini seputar MineWatch EIA dan perkembangan teknologi monitoring
          </p>
        </div>

        {/* Featured Article */}
        <div className="mb-10">
          <div className="relative group rounded-2xl overflow-hidden shadow-xl cursor-pointer">
            <img 
              src={newsArticles[0].image}
              alt={newsArticles[0].title}
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-blue-600 rounded-full text-xs font-bold uppercase tracking-wide">
                  {newsArticles[0].category}
                </span>
                <div className="flex items-center gap-1.5 text-white/80 text-sm">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{newsArticles[0].date}</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/80 text-sm">
                  <User className="w-3.5 h-3.5" />
                  <span>{newsArticles[0].author}</span>
                </div>
              </div>
              <h2 className="text-3xl font-black mb-3 leading-tight">{newsArticles[0].title}</h2>
              <p className="text-white/90 mb-5 max-w-3xl">{newsArticles[0].excerpt}</p>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-white text-gray-900 rounded-full font-bold hover:bg-gray-100 transition-all">
                Baca Selengkapnya
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Categories Filter */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors">
            Semua
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 border-2 border-gray-200 rounded-full text-sm font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors">
            Kebijakan
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 border-2 border-gray-200 rounded-full text-sm font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors">
            Teknologi
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 border-2 border-gray-200 rounded-full text-sm font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors">
            Regulasi
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 border-2 border-gray-200 rounded-full text-sm font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors">
            Event
          </button>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsArticles.slice(1).map((article) => (
            <article key={article.id} className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold uppercase tracking-wide rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>5 min</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {article.tags.map((tag, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <button className="flex items-center gap-2 text-blue-600 text-sm font-bold group-hover:gap-3 transition-all">
                  Baca Selengkapnya
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-10 text-center">
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-full font-bold hover:shadow-lg hover:scale-105 transition-all">
            Muat Lebih Banyak
          </button>
        </div>
      </div>
    </div>
  );
}