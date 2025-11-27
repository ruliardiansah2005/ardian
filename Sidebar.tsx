import { LayoutDashboard, FileText, Satellite, Map, Settings, LogOut, Globe } from 'lucide-react';
import type { Page } from '../App';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export default function Sidebar({ currentPage, onNavigate, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard' as Page, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'eia' as Page, label: 'EIA Assessment', icon: FileText },
    { id: 'satellite' as Page, label: 'Satelit Monitoring', icon: Satellite },
    { id: 'onemap' as Page, label: 'One Map Policy', icon: Map },
    { id: 'admin' as Page, label: 'Admin Panel', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-950 text-white flex flex-col shadow-2xl border-r border-green-300/10">
      {/* Logo */}
      <div className="p-6 border-b border-green-300/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-300 to-emerald-400 rounded-lg flex items-center justify-center">
            <Globe className="w-6 h-6 text-gray-900" />
          </div>
          <div>
            <h2 className="text-green-300">Urban Mining GIS</h2>
            <p className="text-green-200/60 text-sm">Platform Monitoring</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-green-300 to-emerald-400 text-gray-900 shadow-lg shadow-green-500/20'
                    : 'text-green-200/70 hover:bg-gray-800/50 hover:text-green-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-green-300/10">
        <div className="mb-3 px-4 py-2 bg-gray-800/50 rounded-lg border border-green-300/10">
          <p className="text-green-200 text-sm">Administrator</p>
          <p className="text-green-200/60 text-xs">admin@mininggis.go.id</p>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-green-200/70 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-all border border-transparent hover:border-red-500/30"
        >
          <LogOut className="w-5 h-5" />
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  );
}