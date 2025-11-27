import { Mail, Phone, MapPin, Clock, MessageCircle, Send, Building2, Users, Globe } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen p-6 md:p-8 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gray-900 mb-3">Hubungi Kami</h1>
          <p className="text-lg text-gray-600">
            Kami siap membantu Anda
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-blue-100 hover:border-blue-500 transition-all">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Telepon</h3>
            <a href="tel:+622187654321" className="text-blue-600 hover:text-blue-700 font-semibold">
              +62 21 8765 4321
            </a>
            <p className="text-sm text-gray-500 mt-1">Senin - Jumat, 08:00 - 17:00 WIB</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-emerald-100 hover:border-emerald-500 transition-all">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">WhatsApp</h3>
            <a 
              href="https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20bertanya%20tentang%20MineWatch%20EIA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 hover:text-emerald-700 font-semibold"
            >
              +62 812 3456 7890
            </a>
            <p className="text-sm text-gray-500 mt-1">Fast Response 24/7</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-purple-100 hover:border-purple-500 transition-all">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Email</h3>
            <a href="mailto:info@minewatch-eia.com" className="text-purple-600 hover:text-purple-700 font-semibold">
              info@minewatch-eia.com
            </a>
            <p className="text-sm text-gray-500 mt-1">Respon dalam 24 jam</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Office Info */}
          <div className="space-y-6">
            {/* Main Office */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Kantor Pusat</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-900">
                      Gedung Green Office Park<br />
                      Jl. BSD Green Office Park Jaya<br />
                      BSD City, Tangerang Selatan 15345<br />
                      Banten, Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-900">
                      Senin - Jumat: 08:00 - 17:00 WIB<br />
                      Sabtu: 09:00 - 13:00 WIB<br />
                      Minggu & Libur: Tutup
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <a href="https://minewatch-eia.com" className="text-blue-600 hover:underline">
                      www.minewatch-eia.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Regional Office */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-5">Kantor Regional</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Jakarta</h4>
                  <p className="text-sm text-gray-600">
                    Plaza Indonesia, Lantai 15<br />
                    Jl. MH Thamrin Kav. 28-30, Jakarta Pusat 10350
                  </p>
                  <p className="text-sm text-blue-600 mt-1">Tel: +62 21 2345 6789</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Surabaya</h4>
                  <p className="text-sm text-gray-600">
                    Tunjungan Plaza 4, Lantai 8<br />
                    Jl. Basuki Rahmat No.8-12, Surabaya 60261
                  </p>
                  <p className="text-sm text-blue-600 mt-1">Tel: +62 31 5678 9012</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Bandung</h4>
                  <p className="text-sm text-gray-600">
                    Bandung Trade Center, Lantai 10<br />
                    Jl. Dr. Djunjunan No.143, Bandung 40173
                  </p>
                  <p className="text-sm text-blue-600 mt-1">Tel: +62 22 8765 4321</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white p-4 rounded-2xl shadow-lg border-2 border-gray-100">
              <div className="aspect-video rounded-xl overflow-hidden bg-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.995687388449!2d106.63933431476886!3d-6.266944995454673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fb29a7c7f2e7%3A0x65dc37e2ec52c779!2sBSD%20Green%20Office%20Park!5e0!3m2!1sen!2sid!4v1635234567890!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Office Location"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-gray-100">
            <div className="mb-6">
              <h3 className="text-2xl font-black text-gray-900 mb-2">Kirim Pesan</h3>
              <p className="text-gray-600">Isi formulir dan kami akan segera merespon</p>
            </div>

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-emerald-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Pesan Terkirim!</h4>
                <p className="text-gray-600">Kami akan menghubungi Anda segera.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Nama Lengkap *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Nama Anda"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="email@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Nomor Telepon</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="+62 812 3456 7890"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Subjek *</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Topik pesan Anda"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Pesan *</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors min-h-[150px] resize-y"
                    placeholder="Tulis pesan Anda di sini..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all ${
                    loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02]'
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Kirim Pesan
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Additional Contact Info */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-2xl border-2 border-blue-200">
            <Users className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-bold text-gray-900 mb-2">Partnership</h3>
            <a href="mailto:partnership@minewatch-eia.com" className="text-sm font-semibold text-blue-600 hover:underline">
              partnership@minewatch-eia.com
            </a>
          </div>

          <div className="bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-200">
            <MessageCircle className="w-8 h-8 text-emerald-600 mb-3" />
            <h3 className="font-bold text-gray-900 mb-2">Media & Press</h3>
            <a href="mailto:media@minewatch-eia.com" className="text-sm font-semibold text-emerald-600 hover:underline">
              media@minewatch-eia.com
            </a>
          </div>

          <div className="bg-purple-50 p-6 rounded-2xl border-2 border-purple-200">
            <Building2 className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="font-bold text-gray-900 mb-2">Corporate</h3>
            <a href="mailto:corporate@minewatch-eia.com" className="text-sm font-semibold text-purple-600 hover:underline">
              corporate@minewatch-eia.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}