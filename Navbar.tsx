import { useState } from 'react';
import { Menu, X, LogOut, User, Shield, ChevronDown } from 'lucide-react';
import type { Page, UserRole } from '../App';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  userRole: UserRole;
}

export default function Navbar({ currentPage, onNavigate, onLogout, userRole }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const menuItems = [
    { id: 'dashboard' as Page, label: 'Dashboard', category: 'main' },
    { id: 'onemap' as Page, label: 'One Map', category: 'main' },
    { id: 'eia' as Page, label: 'EIA Assessment', category: 'analysis' },
    { id: 'satellite' as Page, label: 'Monitoring Satelit', category: 'analysis' },
    { id: 'landuse' as Page, label: 'Penggunaan Lahan', category: 'analysis' },
    { id: 'ndvi' as Page, label: 'Vegetation Index', category: 'analysis' },
    { id: 'imagery' as Page, label: 'Citra Satelit', category: 'analysis' },
    { id: 'news' as Page, label: 'Berita', category: 'info' },
    { id: 'help' as Page, label: 'Bantuan', category: 'info' },
    { id: 'feedback' as Page, label: 'Saran & Masukan', category: 'info' },
    { id: 'contact' as Page, label: 'Kontak', category: 'info' },
  ];

  const mainMenuItems = menuItems.filter(item => item.category === 'main');
  const analysisMenuItems = menuItems.filter(item => item.category === 'analysis');
  const infoMenuItems = menuItems.filter(item => item.category === 'info');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-black text-gray-900 leading-none">MineWatch EIA</h1>
              <p className="text-[10px] text-gray-500 leading-none">Environmental Impact Assessment</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {mainMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                  currentPage === item.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Analysis Dropdown */}
            <div className="relative">
              <button
                onClick={() => setActiveDropdown(activeDropdown === 'analysis' ? null : 'analysis')}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1 ${
                  analysisMenuItems.some(item => item.id === currentPage)
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Analisis & Data
                <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'analysis' ? 'rotate-180' : ''}`} />
              </button>
              
              {activeDropdown === 'analysis' && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setActiveDropdown(null)}
                  ></div>
                  <div className="absolute top-full mt-1 right-0 w-52 bg-white rounded-xl shadow-xl border border-gray-200 py-1.5 z-20">
                    {analysisMenuItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          onNavigate(item.id);
                          setActiveDropdown(null);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm transition-all ${
                          currentPage === item.id
                            ? 'bg-blue-50 text-blue-700 font-semibold'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Info & Help Dropdown */}
            <div className="relative">
              <button
                onClick={() => setActiveDropdown(activeDropdown === 'info' ? null : 'info')}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1 ${
                  infoMenuItems.some(item => item.id === currentPage)
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Info & Bantuan
                <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'info' ? 'rotate-180' : ''}`} />
              </button>
              
              {activeDropdown === 'info' && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setActiveDropdown(null)}
                  ></div>
                  <div className="absolute top-full mt-1 right-0 w-52 bg-white rounded-xl shadow-xl border border-gray-200 py-1.5 z-20">
                    {infoMenuItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          onNavigate(item.id);
                          setActiveDropdown(null);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm transition-all ${
                          currentPage === item.id
                            ? 'bg-emerald-50 text-emerald-700 font-semibold'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {userRole === 'admin' && (
              <button
                onClick={() => onNavigate('admin')}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                  currentPage === 'admin'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Admin Panel
              </button>
            )}
          </div>

          {/* Right Side - User Info */}
          <div className="flex items-center gap-2">
            {/* User Role Badge */}
            <div className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg ${
              userRole === 'admin' ? 'bg-blue-50' : 'bg-emerald-50'
            }`}>
              {userRole === 'admin' ? (
                <Shield className="w-4 h-4 text-blue-600" />
              ) : (
                <User className="w-4 h-4 text-emerald-600" />
              )}
              <span className={`text-xs font-bold ${
                userRole === 'admin' ? 'text-blue-700' : 'text-emerald-700'
              }`}>
                {userRole === 'admin' ? 'Admin' : 'User'}
              </span>
            </div>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Keluar</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-3 space-y-1">
            {mainMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                  currentPage === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="border-t border-gray-200 pt-2 mt-2">
              <p className="px-3 py-1 text-xs font-bold text-gray-500 uppercase">Analisis & Data</p>
              {analysisMenuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                    currentPage === item.id
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-2 mt-2">
              <p className="px-3 py-1 text-xs font-bold text-gray-500 uppercase">Info & Bantuan</p>
              {infoMenuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                    currentPage === item.id
                      ? 'bg-emerald-50 text-emerald-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {userRole === 'admin' && (
              <button
                onClick={() => {
                  onNavigate('admin');
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition-all mt-2 ${
                  currentPage === 'admin'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Admin Panel
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}