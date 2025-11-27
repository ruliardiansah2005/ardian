import { useState, useEffect } from 'react';
import { Shield, User, Lock, ArrowLeft, Eye, EyeOff, Mail, UserPlus, KeyRound } from 'lucide-react';
import { login, register, forgotPassword, resetPassword } from '../utils/auth';
import type { UserRole } from '../App';

interface LoginPageProps {
  onLogin: (role: UserRole, userName: string) => void;
  onBack: () => void;
}

type ViewMode = 'select-role' | 'login' | 'register' | 'forgot-password' | 'reset-password';

// Storage keys for Remember Me
const REMEMBER_KEYS = {
  EMAIL: 'minewatch_remembered_email',
  PASSWORD: 'minewatch_remembered_password',
  ENABLED: 'minewatch_remember_enabled',
};

export default function LoginPage({ onLogin, onBack }: LoginPageProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('select-role');
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  
  // Login/Register fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Reset password fields
  const [resetEmail, setResetEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showResetCode, setShowResetCode] = useState(false);
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Load saved credentials on mount
  useEffect(() => {
    const savedEmail = localStorage.getItem(REMEMBER_KEYS.EMAIL);
    const savedPassword = localStorage.getItem(REMEMBER_KEYS.PASSWORD);
    const isRememberEnabled = localStorage.getItem(REMEMBER_KEYS.ENABLED) === 'true';

    if (isRememberEnabled && savedEmail && savedPassword) {
      setEmail(savedEmail);
      setPassword(savedPassword);
      setRememberMe(true);
    }
  }, []);

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    setViewMode('login');
    setError('');
    setSuccess('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await login(email, password, rememberMe);
      
      // Save credentials if Remember Me is checked
      if (rememberMe) {
        localStorage.setItem(REMEMBER_KEYS.EMAIL, email);
        localStorage.setItem(REMEMBER_KEYS.PASSWORD, password);
        localStorage.setItem(REMEMBER_KEYS.ENABLED, 'true');
      } else {
        // Clear saved credentials if unchecked
        localStorage.removeItem(REMEMBER_KEYS.EMAIL);
        localStorage.removeItem(REMEMBER_KEYS.PASSWORD);
        localStorage.removeItem(REMEMBER_KEYS.ENABLED);
      }
      
      // Determine role based on email or user data
      const userRole = response.user.role === 'admin' || response.user.email.includes('admin') ? 'admin' : 'user';
      
      setSuccess('Login berhasil!');
      setTimeout(() => {
        onLogin(userRole, response.user.name);
      }, 500);
    } catch (err: any) {
      setError(err.message || 'Login gagal. Periksa email dan password Anda.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Password dan konfirmasi password tidak cocok');
      return;
    }

    if (password.length < 6) {
      setError('Password minimal 6 karakter');
      return;
    }

    setLoading(true);

    try {
      await register(email, password, name);
      setSuccess('Registrasi berhasil! Silakan login.');
      
      // Clear form and switch to login
      setTimeout(() => {
        setViewMode('login');
        setPassword('');
        setConfirmPassword('');
        setName('');
        setSuccess('');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Registrasi gagal. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await forgotPassword(resetEmail);
      setSuccess(`Kode reset telah dikirim! Kode: ${response.demo_code}`);
      setShowResetCode(true);
    } catch (err: any) {
      setError(err.message || 'Gagal mengirim kode reset. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirmNewPassword) {
      setError('Password baru dan konfirmasi tidak cocok');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password minimal 6 karakter');
      return;
    }

    setLoading(true);

    try {
      await resetPassword(resetEmail, resetCode, newPassword);
      setSuccess('Password berhasil direset! Silakan login.');
      
      // Reset form and switch to login
      setTimeout(() => {
        setViewMode('login');
        setEmail(resetEmail);
        setResetEmail('');
        setResetCode('');
        setNewPassword('');
        setConfirmNewPassword('');
        setShowResetCode(false);
        setSuccess('');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Reset password gagal. Periksa kode Anda.');
    } finally {
      setLoading(false);
    }
  };

  const resetToRoleSelection = () => {
    setViewMode('select-role');
    setSelectedRole(null);
    setEmail('');
    setPassword('');
    setName('');
    setConfirmPassword('');
    setResetEmail('');
    setResetCode('');
    setNewPassword('');
    setConfirmNewPassword('');
    setRememberMe(false);
    setShowResetCode(false);
    setError('');
    setSuccess('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center gap-2 text-white/70 hover:text-white transition-colors z-10"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Kembali</span>
      </button>

      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8 relative z-10">
        {/* Left Side - Branding */}
        <div className="hidden md:flex flex-col justify-center text-white space-y-6">
          <div className="space-y-4">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              <span className="text-sm">Environmental Impact Assessment</span>
            </div>
            <h1 className="text-5xl leading-tight font-black">
              MineWatch EIA<br />
              <span className="text-emerald-400">Platform Terpadu</span>
            </h1>
            <p className="text-white/70 text-lg">
              Platform monitoring dan assessment dampak lingkungan pertambangan berbasis teknologi GIS terintegrasi
            </p>
          </div>

          <div className="space-y-3 pt-6">
            <div className="flex items-center gap-3 text-white/60">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <span>Real-time Monitoring</span>
            </div>
            <div className="flex items-center gap-3 text-white/60">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <span>Environmental Impact Assessment</span>
            </div>
            <div className="flex items-center gap-3 text-white/60">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <span>Satellite Data Integration</span>
            </div>
          </div>
        </div>

        {/* Right Side - Forms */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          {/* Role Selection */}
          {viewMode === 'select-role' && (
            <>
              <div className="mb-8">
                <h2 className="text-3xl font-black text-gray-900 mb-2">Masuk ke Sistem</h2>
                <p className="text-gray-600">Pilih role untuk melanjutkan</p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => handleSelectRole('admin')}
                  className="w-full p-6 border-2 border-gray-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Shield className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <h3 className="text-xl font-black text-gray-900 mb-1">Administrator</h3>
                      <p className="text-gray-600 text-sm">Akses penuh untuk mengelola data dan sistem</p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectRole('user')}
                  className="w-full p-6 border-2 border-gray-200 rounded-2xl hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <User className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <h3 className="text-xl font-black text-gray-900 mb-1">Pengguna Umum</h3>
                      <p className="text-gray-600 text-sm">Akses untuk melihat data dan laporan</p>
                    </div>
                  </div>
                </button>
              </div>
            </>
          )}

          {/* Login Form */}
          {viewMode === 'login' && (
            <>
              <div className="mb-8">
                <button
                  onClick={resetToRoleSelection}
                  className="text-sm text-gray-600 hover:text-gray-900 mb-4 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Ganti Role
                </button>
                <h2 className="text-3xl font-black text-gray-900 mb-2">Login</h2>
                <p className="text-gray-600">Masuk sebagai {selectedRole === 'admin' ? 'Administrator' : 'Pengguna Umum'}</p>
              </div>

              {/* Demo Account Info */}
              <div className="mb-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
                <p className="text-sm text-blue-900 font-semibold mb-2">💡 Demo Account</p>
                <p className="text-xs text-blue-700 mb-1">
                  <strong>Belum punya akun?</strong> Klik "Daftar Sekarang" di bawah untuk membuat akun baru.
                </p>
                <p className="text-xs text-blue-700">
                  Atau gunakan demo: <strong>demo@minewatch.com</strong> / <strong>demo123</strong>
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="nama@email.com"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Masukkan password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-600">Ingat saya</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setViewMode('forgot-password')}
                    className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    Lupa Password?
                  </button>
                </div>

                {/* Messages */}
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
                    {success}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 rounded-xl font-bold text-white transition-all ${
                    selectedRole === 'admin'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:shadow-lg hover:shadow-blue-500/50'
                      : 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:shadow-lg hover:shadow-emerald-500/50'
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {loading ? 'Memproses...' : 'Masuk'}
                </button>

                {/* Register Link */}
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('register')}
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Belum punya akun? <span className="font-bold text-blue-600">Daftar Sekarang</span>
                  </button>
                </div>
              </form>
            </>
          )}

          {/* Register Form */}
          {viewMode === 'register' && (
            <>
              <div className="mb-8">
                <button
                  onClick={() => setViewMode('login')}
                  className="text-sm text-gray-600 hover:text-gray-900 mb-4 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Kembali ke Login
                </button>
                <h2 className="text-3xl font-black text-gray-900 mb-2">Daftar Akun</h2>
                <p className="text-gray-600">Buat akun baru untuk menggunakan platform</p>
              </div>

              <form onSubmit={handleRegister} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Nama Lengkap</label>
                  <div className="relative">
                    <UserPlus className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Nama lengkap Anda"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="nama@email.com"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Minimal 6 karakter"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Konfirmasi Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Ulangi password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
                      aria-label="Toggle password visibility"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Messages */}
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
                    {success}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-emerald-600 hover:shadow-lg transition-all ${
                    loading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {loading ? 'Mendaftar...' : 'Daftar Sekarang'}
                </button>

                {/* Login Link */}
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('login')}
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Sudah punya akun? <span className="font-bold text-blue-600">Login</span>
                  </button>
                </div>
              </form>
            </>
          )}

          {/* Forgot Password Form */}
          {viewMode === 'forgot-password' && (
            <>
              <div className="mb-8">
                <button
                  onClick={() => setViewMode('login')}
                  className="text-sm text-gray-600 hover:text-gray-900 mb-4 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Kembali ke Login
                </button>
                <h2 className="text-3xl font-black text-gray-900 mb-2">Lupa Password</h2>
                <p className="text-gray-600">Masukkan email untuk menerima kode reset</p>
              </div>

              <form onSubmit={handleForgotPassword} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="nama@email.com"
                      required
                    />
                  </div>
                </div>

                {/* Messages */}
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
                    {success}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:shadow-lg transition-all ${
                    loading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {loading ? 'Mengirim...' : 'Kirim Kode Reset'}
                </button>

                {/* Reset Password Button */}
                {showResetCode && (
                  <button
                    type="button"
                    onClick={() => setViewMode('reset-password')}
                    className="w-full py-3.5 rounded-xl font-bold text-blue-600 border-2 border-blue-600 hover:bg-blue-50 transition-all"
                  >
                    Sudah Punya Kode? Reset Password
                  </button>
                )}
              </form>
            </>
          )}

          {/* Reset Password Form */}
          {viewMode === 'reset-password' && (
            <>
              <div className="mb-8">
                <button
                  onClick={() => setViewMode('forgot-password')}
                  className="text-sm text-gray-600 hover:text-gray-900 mb-4 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Kembali
                </button>
                <h2 className="text-3xl font-black text-gray-900 mb-2">Reset Password</h2>
                <p className="text-gray-600">Masukkan kode dan password baru</p>
              </div>

              <form onSubmit={handleResetPassword} className="space-y-5">
                {/* Email (readonly) */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={resetEmail}
                      readOnly
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50"
                    />
                  </div>
                </div>

                {/* Reset Code */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Kode Reset</label>
                  <div className="relative">
                    <KeyRound className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={resetCode}
                      onChange={(e) => setResetCode(e.target.value.toUpperCase())}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors uppercase"
                      placeholder="XXXXXX"
                      required
                      maxLength={6}
                    />
                  </div>
                </div>

                {/* New Password */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Password Baru</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Minimal 6 karakter"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm New Password */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Konfirmasi Password Baru</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Ulangi password baru"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
                      aria-label="Toggle password visibility"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Messages */}
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
                    {success}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:shadow-lg transition-all ${
                    loading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {loading ? 'Mereset...' : 'Reset Password'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}