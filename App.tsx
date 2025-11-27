import { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import EIAModule from './components/EIAModule';
import SatelliteMonitoring from './components/SatelliteMonitoring';
import OneMapPolicy from './components/OneMapPolicy';
import AdminPanel from './components/AdminPanel';
import LandUsePage from './components/LandUsePage';
import NDVIPage from './components/NDVIPage';
import ImageryPage from './components/ImageryPage';
import NewsPage from './components/NewsPage';
import FeedbackPage from './components/FeedbackPage';
import HelpPage from './components/HelpPage';
import ContactPage from './components/ContactPage';
import Navbar from './components/Navbar';
import WelcomeModal from './components/WelcomeModal';
import './index.css';
import 'leaflet/dist/leaflet.css';

export type Page = 'landing' | 'login' | 'dashboard' | 'eia' | 'satellite' | 'onemap' | 'admin' | 'landuse' | 'ndvi' | 'imagery' | 'news' | 'feedback' | 'help' | 'contact';
export type UserRole = 'admin' | 'user' | null;

export interface MiningPermit {
  id: string;
  name: string;
  company: string;
  location: [number, number];
  area: number;
  status: 'active' | 'pending' | 'expired';
  permitNumber: string;
  issueDate: string;
  expiryDate: string;
}

export interface EIAReport {
  id: string;
  permitId: string;
  permitName: string;
  assessmentDate: string;
  airQuality: number;
  waterQuality: number;
  noiseLevel: number;
  soilCondition: number;
  overallScore: number;
  status: 'good' | 'warning' | 'critical';
  notes: string;
}

export interface SatelliteData {
  id: string;
  permitId: string;
  location: string;
  captureDate: string;
  landCover: {
    vegetation: number;
    bareLand: number;
    water: number;
    urban: number;
  };
  changeDetection: number;
  alerts: string[];
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userName, setUserName] = useState<string>('');
  const [showWelcome, setShowWelcome] = useState(false);

  // State untuk data permits
  const [permits, setPermits] = useState<MiningPermit[]>([
    {
      id: '1',
      name: 'Site Mining Jakarta Timur A',
      company: 'PT Tambang Sejahtera',
      location: [-6.2088, 106.8456],
      area: 25.5,
      status: 'active',
      permitNumber: 'IUP-001/2024',
      issueDate: '2024-01-15',
      expiryDate: '2027-01-15'
    },
    {
      id: '2',
      name: 'Site Mining Bekasi B',
      company: 'PT Urban Mining Indo',
      location: [-6.2383, 106.9756],
      area: 18.3,
      status: 'active',
      permitNumber: 'IUP-002/2024',
      issueDate: '2024-03-20',
      expiryDate: '2027-03-20'
    },
    {
      id: '3',
      name: 'Site Mining Tangerang C',
      company: 'PT Mineral Nusantara',
      location: [-6.1781, 106.6298],
      area: 32.7,
      status: 'pending',
      permitNumber: 'IUP-003/2024',
      issueDate: '2024-11-01',
      expiryDate: '2027-11-01'
    },
    {
      id: '4',
      name: 'Site Mining Depok D',
      company: 'PT Mitra Tambang',
      location: [-6.4025, 106.7942],
      area: 15.2,
      status: 'active',
      permitNumber: 'IUP-004/2023',
      issueDate: '2023-06-10',
      expiryDate: '2026-06-10'
    }
  ]);

  // State untuk EIA reports
  const [eiaReports, setEiaReports] = useState<EIAReport[]>([
    {
      id: '1',
      permitId: '1',
      permitName: 'Site Mining Jakarta Timur A',
      assessmentDate: '2024-11-20',
      airQuality: 78,
      waterQuality: 82,
      noiseLevel: 65,
      soilCondition: 75,
      overallScore: 75,
      status: 'good',
      notes: 'Kondisi lingkungan stabil, tidak ada pelanggaran signifikan'
    },
    {
      id: '2',
      permitId: '2',
      permitName: 'Site Mining Bekasi B',
      assessmentDate: '2024-11-18',
      airQuality: 65,
      waterQuality: 58,
      noiseLevel: 52,
      soilCondition: 60,
      overallScore: 59,
      status: 'warning',
      notes: 'Kualitas air perlu perhatian khusus, monitoring intensif diperlukan'
    },
    {
      id: '3',
      permitId: '4',
      permitName: 'Site Mining Depok D',
      assessmentDate: '2024-11-22',
      airQuality: 85,
      waterQuality: 88,
      noiseLevel: 80,
      soilCondition: 82,
      overallScore: 84,
      status: 'good',
      notes: 'Pengelolaan lingkungan sangat baik, sesuai standar'
    }
  ]);

  // State untuk satellite data
  const [satelliteData, setSatelliteData] = useState<SatelliteData[]>([
    {
      id: '1',
      permitId: '1',
      location: 'Site Mining Jakarta Timur A',
      captureDate: '2024-11-23',
      landCover: {
        vegetation: 35,
        bareLand: 45,
        water: 5,
        urban: 15
      },
      changeDetection: -8,
      alerts: ['Penurunan tutupan vegetasi 8% dari bulan lalu']
    },
    {
      id: '2',
      permitId: '2',
      location: 'Site Mining Bekasi B',
      captureDate: '2024-11-23',
      landCover: {
        vegetation: 25,
        bareLand: 55,
        water: 8,
        urban: 12
      },
      changeDetection: -12,
      alerts: ['Penurunan vegetasi signifikan', 'Perluasan area tambang terdeteksi']
    },
    {
      id: '3',
      permitId: '4',
      location: 'Site Mining Depok D',
      captureDate: '2024-11-23',
      landCover: {
        vegetation: 48,
        bareLand: 35,
        water: 7,
        urban: 10
      },
      changeDetection: 2,
      alerts: []
    }
  ]);

  const handleLogin = (role: UserRole, userName: string) => {
    setUserRole(role);
    setUserName(userName);
    setCurrentPage('dashboard');
    setShowWelcome(true);
  };

  const handleLogout = () => {
    setUserRole(null);
    setUserName('');
    setCurrentPage('landing');
    setShowWelcome(false);
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  // CRUD operations for permits (admin only)
  const addPermit = (permit: Omit<MiningPermit, 'id'>) => {
    if (userRole !== 'admin') return;
    const newPermit = {
      ...permit,
      id: Date.now().toString()
    };
    setPermits([...permits, newPermit]);
  };

  const updatePermit = (id: string, updatedPermit: Partial<MiningPermit>) => {
    if (userRole !== 'admin') return;
    setPermits(permits.map(p => p.id === id ? { ...p, ...updatedPermit } : p));
  };

  const deletePermit = (id: string) => {
    if (userRole !== 'admin') return;
    setPermits(permits.filter(p => p.id !== id));
  };

  // CRUD operations for EIA (admin only)
  const addEIAReport = (report: Omit<EIAReport, 'id'>) => {
    if (userRole !== 'admin') return;
    const newReport = {
      ...report,
      id: Date.now().toString()
    };
    setEiaReports([...eiaReports, newReport]);
  };

  const updateEIAReport = (id: string, updatedReport: Partial<EIAReport>) => {
    if (userRole !== 'admin') return;
    setEiaReports(eiaReports.map(r => r.id === id ? { ...r, ...updatedReport } : r));
  };

  const deleteEIAReport = (id: string) => {
    if (userRole !== 'admin') return;
    setEiaReports(eiaReports.filter(r => r.id !== id));
  };

  // CRUD operations for Satellite Data (admin only)
  const addSatelliteData = (data: Omit<SatelliteData, 'id'>) => {
    if (userRole !== 'admin') return;
    const newData = {
      ...data,
      id: Date.now().toString()
    };
    setSatelliteData([...satelliteData, newData]);
  };

  const updateSatelliteData = (id: string, updatedData: Partial<SatelliteData>) => {
    if (userRole !== 'admin') return;
    setSatelliteData(satelliteData.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };

  const deleteSatelliteData = (id: string) => {
    if (userRole !== 'admin') return;
    setSatelliteData(satelliteData.filter(s => s.id !== id));
  };

  if (currentPage === 'landing') {
    return <LandingPage onNavigate={handleNavigate} />;
  }

  if (currentPage === 'login') {
    return <LoginPage onLogin={handleLogin} onBack={() => setCurrentPage('landing')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        userRole={userRole}
      />
      <main className="pt-20">
        {currentPage === 'dashboard' && (
          <Dashboard 
            permits={permits}
            eiaReports={eiaReports}
            satelliteData={satelliteData}
          />
        )}
        {currentPage === 'eia' && (
          <EIAModule 
            reports={eiaReports}
            permits={permits}
            onAddReport={addEIAReport}
            onUpdateReport={updateEIAReport}
            onDeleteReport={deleteEIAReport}
            userRole={userRole}
          />
        )}
        {currentPage === 'satellite' && (
          <SatelliteMonitoring 
            data={satelliteData}
            permits={permits}
            onAddData={addSatelliteData}
            onUpdateData={updateSatelliteData}
            onDeleteData={deleteSatelliteData}
            UserRole={userRole}
          />
        )}
        {currentPage === 'onemap' && (
          <OneMapPolicy 
            permits={permits}
          />
        )}
        {currentPage === 'landuse' && (
          <LandUsePage permits={permits} />
        )}
        {currentPage === 'ndvi' && (
          <NDVIPage permits={permits} />
        )}
        {currentPage === 'imagery' && (
          <ImageryPage permits={permits} />
        )}
        {currentPage === 'admin' && userRole === 'admin' && (
          <AdminPanel 
            permits={permits}
            onAddPermit={addPermit}
            onUpdatePermit={updatePermit}
            onDeletePermit={deletePermit}
          />
        )}
        {currentPage === 'news' && (
          <NewsPage />
        )}
        {currentPage === 'feedback' && (
          <FeedbackPage />
        )}
        {currentPage === 'help' && (
          <HelpPage />
        )}
        {currentPage === 'contact' && (
          <ContactPage />
        )}
      </main>
      {showWelcome && <WelcomeModal onClose={() => setShowWelcome(false)} userName={userName} />}
    </div>
  );
}