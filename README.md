# MineWatch EIA Platform 🗺️

Platform komprehensif untuk Environmental Impact Assessment (EIA), monitoring real-time, dan analisis dampak lingkungan dari aktivitas pertambangan perkotaan berbasis teknologi GIS.

## 🚀 Features

### Frontend Features
- ✅ **Dual Login System** - Terpisah untuk Admin & User
- ✅ **Interactive Maps** - ESRI Basemap (Street, Satellite, Topographic)
- ✅ **Real-time Monitoring** - Dashboard dengan statistik live
- ✅ **EIA Assessment** - Environmental Impact Analysis
- ✅ **Satellite Monitoring** - Land cover change detection
- ✅ **NDVI Analysis** - Vegetation health monitoring
- ✅ **Land Use Mapping** - Klasifikasi penggunaan lahan
- ✅ **Multitemporal Imagery** - Time series satellite data
- ✅ **One Map Policy** - Integrated spatial data

### Backend API Features
- ✅ RESTful API with Express.js
- ✅ CRUD operations for Permits, EIA Reports, Satellite Data
- ✅ Authentication & Authorization
- ✅ CORS enabled for cross-origin requests

## 📦 Installation

### Frontend Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Run backend server
npm start
# or with auto-reload
npm run dev
```

## 🔧 Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update environment variables jika diperlukan:
```
VITE_API_URL=http://localhost:3001/api
```

## 🗺️ Map Features

### Scroll Wheel Zoom
Peta sudah diaktifkan dengan fitur:
- ✅ Scroll wheel zoom (gunakan mouse scroll)
- ✅ Double click zoom
- ✅ Touch zoom (mobile)
- ✅ Pinch to zoom (mobile)
- ✅ Drag to pan

### Map Layers
- **Street Map** - ESRI World Street Map
- **Satellite** - ESRI World Imagery
- **Topographic** - ESRI World Topo Map

### Interactive Features
- Click pada peta untuk menandai lokasi (Admin panel)
- Hover pada marker untuk preview
- Click marker untuk detail lengkap
- Fullscreen mode
- Layer switching

## 👤 Demo Credentials

### Administrator
- **Username:** `admin`
- **Password:** `admin123`
- **Access:** Full CRUD operations

### User
- **Username:** `user`
- **Password:** `user123`
- **Access:** View only

## 📡 API Endpoints

### Authentication
```
POST /api/auth/login
```

### Permits Management
```
GET    /api/permits
GET    /api/permits/:id
POST   /api/permits
PUT    /api/permits/:id
DELETE /api/permits/:id
```

### EIA Reports
```
GET    /api/eia-reports
POST   /api/eia-reports
PUT    /api/eia-reports/:id
DELETE /api/eia-reports/:id
```

### Satellite Data
```
GET    /api/satellite-data
POST   /api/satellite-data
PUT    /api/satellite-data/:id
DELETE /api/satellite-data/:id
```

## 🎨 Theme

Platform menggunakan tema konsisten dengan:
- **Primary Color:** Blue (#3b82f6)
- **Secondary Color:** Emerald (#10b981)
- **Typography:** Inter font family
- **Design System:** Modern, clean, professional
- **Components:** Consistent across all pages

## 🏗️ Project Structure

```
urban-mining-gis/
├── backend/              # Backend API
│   ├── server.js        # Express server
│   ├── package.json     # Backend dependencies
│   └── README.md        # Backend documentation
├── components/          # React components
│   ├── Dashboard.tsx
│   ├── LoginPage.tsx
│   ├── LandingPage.tsx
│   ├── Navbar.tsx
│   ├── MapComponent.tsx
│   ├── AdminPanel.tsx
│   ├── EIAModule.tsx
│   ├── SatelliteMonitoring.tsx
│   ├── OneMapPolicy.tsx
│   ├── LandUsePage.tsx
│   ├── NDVIPage.tsx
│   └── ImageryPage.tsx
├── services/            # API services
│   └── api.ts          # API integration
├── styles/             # Styling
│   ├── globals.css
│   └── theme.ts        # Theme configuration
├── App.tsx             # Main app component
└── index.html         # HTML entry point
```

## 🔄 Workflow

1. **User mengunjungi Landing Page**
2. **Klik "Masuk" → Login Page**
3. **Pilih role (Admin/User)**
4. **Masukkan credentials**
5. **Redirect ke Dashboard**
6. **Akses fitur sesuai role**

## 📱 Responsive Design

Platform fully responsive:
- Desktop (1920px+)
- Laptop (1280px - 1919px)
- Tablet (768px - 1279px)
- Mobile (< 768px)

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist folder
```

### Backend (Railway/Heroku)
```bash
cd backend
# Push to your hosting platform
```

## 📝 Notes

- Leaflet maps sudah ter-load dari CDN di `index.html`
- Scroll wheel zoom sudah enabled by default
- Semua komponen menggunakan tema yang konsisten
- Backend API siap production dengan proper error handling
- CORS sudah enabled untuk integrasi frontend-backend

## 🤝 Support

Untuk bantuan dan dokumentasi lebih lanjut, silakan hubungi tim development.

## 📄 License

MIT License - Free to use and modify