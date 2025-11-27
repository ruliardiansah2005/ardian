import { useState } from 'react';
import { MessageSquare, Send, Star, ThumbsUp, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function FeedbackPage() {
  const [feedbackType, setFeedbackType] = useState<'suggestion' | 'bug' | 'praise' | 'other'>('suggestion');
  const [rating, setRating] = useState(0);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFeedbackType('suggestion');
        setRating(0);
        setSubject('');
        setMessage('');
        setEmail('');
      }, 3000);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4">Terima Kasih!</h2>
          <p className="text-lg text-gray-600">
            Feedback Anda sangat berharga bagi kami. Tim kami akan meninjau masukan Anda segera.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-emerald-50 rounded-full mb-4">
            <span className="text-emerald-700 text-sm font-semibold">Saran & Masukan</span>
          </div>
          <h1 className="text-5xl font-black text-gray-900 mb-4">Berikan Feedback Anda</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Bantu kami meningkatkan platform MineWatch EIA dengan memberikan saran, melaporkan bug, atau berbagi pengalaman Anda
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Feedback Type */}
            <div>
              <label className="block text-gray-900 font-bold mb-4">Jenis Feedback</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => setFeedbackType('suggestion')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    feedbackType === 'suggestion'
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-blue-600'
                  }`}
                >
                  <MessageSquare className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-semibold">Saran</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFeedbackType('bug')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    feedbackType === 'bug'
                      ? 'border-red-600 bg-red-50 text-red-700'
                      : 'border-gray-200 hover:border-red-600'
                  }`}
                >
                  <AlertCircle className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-semibold">Bug</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFeedbackType('praise')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    feedbackType === 'praise'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                      : 'border-gray-200 hover:border-emerald-600'
                  }`}
                >
                  <ThumbsUp className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-semibold">Pujian</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFeedbackType('other')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    feedbackType === 'other'
                      ? 'border-gray-600 bg-gray-50 text-gray-700'
                      : 'border-gray-200 hover:border-gray-600'
                  }`}
                >
                  <MessageSquare className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-semibold">Lainnya</span>
                </button>
              </div>
            </div>

            {/* Rating */}
            <div>
              <label className="block text-gray-900 font-bold mb-3">Rating Platform</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-10 h-10 ${
                        star <= rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
                {rating > 0 && (
                  <span className="ml-4 self-center text-gray-600 font-semibold">
                    {rating} / 5
                  </span>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-900 font-bold mb-2">Email (Opsional)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="email@example.com"
              />
              <p className="text-sm text-gray-500 mt-2">
                Kami akan menghubungi Anda jika diperlukan follow-up
              </p>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-gray-900 font-bold mb-2">Subjek</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="Ringkasan singkat feedback Anda"
                required
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-900 font-bold mb-2">Pesan</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors min-h-[200px] resize-y"
                placeholder="Jelaskan feedback Anda secara detail..."
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all ${
                loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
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
                  Kirim Feedback
                </>
              )}
            </button>
          </form>
        </div>

        {/* Info Box */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-2xl border-2 border-blue-200">
            <MessageSquare className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">Saran Fitur</h3>
            <p className="text-sm text-gray-600">
              Punya ide untuk fitur baru? Beri tahu kami!
            </p>
          </div>

          <div className="bg-red-50 p-6 rounded-2xl border-2 border-red-200">
            <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">Laporkan Bug</h3>
            <p className="text-sm text-gray-600">
              Temukan masalah? Bantu kami memperbaikinya
            </p>
          </div>

          <div className="bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-200">
            <ThumbsUp className="w-8 h-8 text-emerald-600 mb-3" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">Apresiasi</h3>
            <p className="text-sm text-gray-600">
              Senang dengan platform kami? Kami ingin tahu!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
