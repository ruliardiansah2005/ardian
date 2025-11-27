import { MapPin, Satellite, Shield, Database, TrendingUp, Globe, ArrowRight, Play, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import LearnMoreModal from './LearnMoreModal';
import type { Page } from '../App';
import { initScrollReveal, smoothScrollTo, addRippleEffect } from '../utils/interactions.js';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Scroll animation dengan JavaScript murni
  useEffect(() => {
    // Handle scroll dengan throttle
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initialize scroll reveal dengan JavaScript
    let observer;
    const timeoutId = setTimeout(() => {
      observer = initScrollReveal({
        threshold: 0.15,
        rootMargin: '-50px'
      });
    }, 100);

    // Add ripple effect ke semua buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => addRippleEffect(button));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (observer) observer.disconnect();
      clearTimeout(timeoutId);
    };
  }, []);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=1200&q=80',
      title: 'Monitoring Pertambangan Real-time',
      description: 'Pemantauan aktivitas tambang dengan teknologi GIS terintegrasi'
    },
    {
      image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80',
      title: 'Pemetaan Digital Akurat',
      description: 'Visualisasi persebaran lokasi tambang dengan ESRI basemap'
    },
    {
      image: 'https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200&q=80',
      title: 'Analisis Vegetation Index',
      description: 'Monitoring kesehatan vegetasi menggunakan data NDVI satelit'
    },
    {
      image: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=1200&q=80',
      title: 'Assessment Dampak Lingkungan',
      description: 'Evaluasi komprehensif kualitas udara, air, tanah dan kebisingan'
    }
  ];

  const news = [
    {
      title: 'Implementasi One Map Policy untuk Transparansi Perizinan Tambang',
      date: '20 Nov 2024',
      category: 'Kebijakan',
      excerpt: 'Sistem peta tunggal untuk mencegah tumpang tindih izin dan meningkatkan transparansi'
    },
    {
      title: 'Teknologi Satelit Sentinel-2 Deteksi Perubahan Tutupan Lahan',
      date: '18 Nov 2024',
      category: 'Teknologi',
      excerpt: 'Pemantauan otomatis menggunakan citra satelit resolusi tinggi'
    },
    {
      title: 'Peningkatan Standar EIA untuk Mining Urban di Jakarta',
      date: '15 Nov 2024',
      category: 'Regulasi',
      excerpt: 'Standar baru untuk evaluasi dampak lingkungan yang lebih ketat'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      } else {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    touchStartX.current = e.clientX;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    touchEndX.current = e.clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      } else {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <style>{`
        .fade-up, .fade-left, .fade-right, .scale-in {
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .fade-up {
          transform: translateY(40px);
        }
        
        .fade-left {
          transform: translateX(-40px);
        }
        
        .fade-right {
          transform: translateX(40px);
        }
        
        .scale-in {
          transform: scale(0.95);
        }
        
        .fade-up.visible, .fade-left.visible, .fade-right.visible {
          opacity: 1;
          transform: translate(0, 0);
        }
        
        .scale-in.visible {
          opacity: 1;
          transform: scale(1);
        }

        /* Organic Blob Shapes */
        .blob {
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          animation: blob-morph 8s ease-in-out infinite;
        }

        @keyframes blob-morph {
          0%, 100% {
            border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          }
          25% {
            border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%;
          }
          50% {
            border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%;
          }
          75% {
            border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%;
          }
        }

        /* Floating Animation */
        .float {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        /* Pulse Animation */
        .pulse-slow {
          animation: pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: .7; }
        }
      `}</style>

      {/* Header */}
      <header 
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrollY > 50 ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(12px)',
          borderBottom: scrollY > 50 ? '1px solid rgba(0, 0, 0, 0.08)' : '1px solid rgba(0, 0, 0, 0.05)'
        }}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-2xl blur opacity-60"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-2xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <div className="text-xl font-black tracking-tight text-gray-900">MineWatch EIA</div>
                <div className="text-xs text-gray-500 tracking-wide">Environmental Impact Assessment</div>
              </div>
            </div>
            <button
              onClick={() => onNavigate('login')}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Masuk
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        {/* Organic Background Shapes */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100 blob opacity-40 -z-10" style={{ transform: 'translate(30%, -30%)' }}></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-100 blob opacity-30 -z-10" style={{ transform: 'translate(-20%, 20%)' }}></div>

        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left Content */}
            <div className="fade-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-blue-700 text-sm font-semibold">Platform GIS Monitoring Terpadu</span>
              </div>
              
              {/* Main Heading - Consistent Typography */}
              <h1 className="text-6xl lg:text-7xl font-black tracking-tight text-gray-900 mb-6 leading-[1.05]">
                MineWatch<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-600">
                  untuk Indonesia
                </span>
              </h1>
              
              {/* Subtitle */}
              <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-xl">
                Pemantauan tambang real-time menggunakan teknologi satelit dan GIS. 
                Integrasi Environmental Impact Assessment dengan One Map Policy.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-12">
                <button
                  onClick={() => onNavigate('login')}
                  className="group px-8 py-4 bg-gray-900 text-white rounded-full font-semibold hover:bg-blue-600 transition-all duration-300 flex items-center gap-2"
                >
                  Akses Platform
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-full font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  Lihat Demo
                </button>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8 pt-8 border-t border-gray-200">
                <div>
                  <div className="text-3xl font-black text-gray-900">150+</div>
                  <div className="text-sm text-gray-600 mt-1">Site Terpantau</div>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div>
                  <div className="text-3xl font-black text-gray-900">98.5%</div>
                  <div className="text-sm text-gray-600 mt-1">Akurasi Data</div>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div>
                  <div className="text-3xl font-black text-gray-900">24/7</div>
                  <div className="text-sm text-gray-600 mt-1">Real-time</div>
                </div>
              </div>
            </div>

            {/* Right - Carousel */}
            <div className="fade-right">
              <div className="relative">
                {/* Floating Accent */}
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full blur-3xl opacity-30 float"></div>
                
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <div 
                    className="relative h-[550px] overflow-hidden cursor-grab active:cursor-grabbing"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    onMouseDown={handleMouseDown}
                    onMouseUp={handleMouseUp}
                    onMouseEnter={() => setIsAutoPlaying(false)}
                    onMouseLeave={() => setIsAutoPlaying(true)}
                  >
                    {slides.map((slide, index) => (
                      <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-700 ease-out ${
                          index === currentSlide ? 'translate-x-0 opacity-100' : index < currentSlide ? '-translate-x-full opacity-0' : 'translate-x-full opacity-0'
                        }`}
                      >
                        <img 
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover"
                          draggable="false"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                        <div className="absolute bottom-8 left-8 right-8 text-white">
                          <h3 className="text-2xl font-black mb-2">{slide.title}</h3>
                          <p className="text-white/90">{slide.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Indicators */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {slides.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setCurrentSlide(index);
                          setIsAutoPlaying(false);
                          setTimeout(() => setIsAutoPlaying(true), 5000);
                        }}
                        className={`rounded-full transition-all ${
                          index === currentSlide ? 'bg-white w-8 h-2' : 'bg-white/50 w-2 h-2 hover:bg-white/70'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Live Badge */}
                  <div className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 bg-emerald-500 rounded-full">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span className="text-white text-xs font-bold uppercase tracking-wider">Live</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="container mx-auto max-w-7xl relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20 fade-up">
            <div className="inline-block px-4 py-2 bg-blue-50 rounded-full mb-4">
              <span className="text-blue-700 text-sm font-semibold">Teknologi & Fitur</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-black tracking-tight text-gray-900 mb-4">
              Platform yang Berbeda
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kombinasi teknologi GIS, analisis satelit, dan kebijakan terintegrasi
            </p>
          </div>
          
          {/* Features Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <div className="group fade-up bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                  <Database className="w-7 h-7 text-white" />
                </div>
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-4">
                GIS-based Environmental Assessment
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Sistem penilaian dampak lingkungan terintegrasi dengan Geographic Information System untuk monitoring kualitas udara, air, tanah, dan kebisingan.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold">Real-time Analysis</span>
                <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold">Multi-parameter</span>
                <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold">Auto Reports</span>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group fade-up bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 text-white">
              <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6">
                <Satellite className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-3xl font-black mb-4">
                Monitoring Satelit
              </h3>
              <p className="text-lg text-emerald-50 leading-relaxed">
                Deteksi perubahan tutupan lahan menggunakan citra satelit Sentinel-2 dan Landsat. Update data setiap 5-10 hari.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group fade-up bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 text-white">
              <div className="w-14 h-14 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center mb-6">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-3xl font-black mb-4">
                One Map Policy
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                Integrasi data perizinan dengan sistem nasional. Mencegah tumpang tindih dan memastikan akurasi spasial tinggi.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group fade-up bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-emerald-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-4">
                Analisis NDVI & Vegetation Index
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Pemantauan kesehatan vegetasi menggunakan Normalized Difference Vegetation Index. Identifikasi area deforestasi otomatis.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold">NDVI Mapping</span>
                <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold">Change Detection</span>
                <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold">Time Series</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-500 to-emerald-600"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div className="scale-in">
              <div className="text-6xl font-black mb-2">150+</div>
              <div className="text-blue-100 font-medium">Site Tambang Terpantau</div>
            </div>
            <div className="scale-in" style={{ transitionDelay: '0.1s' }}>
              <div className="text-6xl font-black mb-2">98%</div>
              <div className="text-blue-100 font-medium">Akurasi Data Spasial</div>
            </div>
            <div className="scale-in" style={{ transitionDelay: '0.2s' }}>
              <div className="text-6xl font-black mb-2">24/7</div>
              <div className="text-blue-100 font-medium">Monitoring Real-time</div>
            </div>
            <div className="scale-in" style={{ transitionDelay: '0.3s' }}>
              <div className="text-6xl font-black mb-2">500+</div>
              <div className="text-blue-100 font-medium">Laporan EIA Diproses</div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-16 fade-up">
            <div className="inline-block px-4 py-2 bg-emerald-50 rounded-full mb-4">
              <span className="text-emerald-700 text-sm font-semibold">Update Terbaru</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-black tracking-tight text-gray-900 mb-4">
              Berita & Perkembangan
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <article key={index} className="group fade-up cursor-pointer" style={{ transitionDelay: `${index * 0.1}s` }}>
                <div className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={`https://images.unsplash.com/photo-${index === 0 ? '1611273426858-450d8e3c9fce' : index === 1 ? '1524661135-423995f22d0b' : '1611348524140-53c9a25263d6'}?w=800&q=80`}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white text-gray-900 text-xs font-bold uppercase tracking-wide rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{item.date}</span>
                </div>
                
                <h3 className="text-2xl font-black text-gray-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {item.excerpt}
                </p>
                
                <button className="flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                  Baca Selengkapnya
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gray-900"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20 float"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-600 rounded-full blur-3xl opacity-20 float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto max-w-4xl relative z-10 text-center fade-up">
          <h2 className="text-5xl lg:text-6xl font-black text-white mb-6">
            Siap Memulai Monitoring?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Bergabunglah dengan puluhan instansi pemerintah dan perusahaan yang telah menggunakan platform MineWatch EIA.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('login')}
              className="px-10 py-4 bg-white text-gray-900 rounded-full font-bold hover:scale-105 transition-transform duration-300"
            >
              Mulai Sekarang
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-10 py-4 border-2 border-white text-white rounded-full font-bold hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Hubungi Kami
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto text-center">
          <p className="text-gray-600">
            © 2025 <span className="font-black text-gray-900">MineWatch EIA</span> — Platform Environmental Impact Assessment untuk Monitoring Tambang Urban
          </p>
        </div>
      </footer>

      <LearnMoreModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}