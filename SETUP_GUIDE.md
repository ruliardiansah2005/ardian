# 🚀 Setup Guide - Urban Mining GIS Platform

## Panduan Lengkap Setup & Konfigurasi

### 📋 Prerequisites

Pastikan Anda sudah menginstall:
- Node.js v16+ 
- npm atau yarn
- Browser modern (Chrome, Firefox, Edge)

---

## 🎯 Quick Start

### 1. Frontend Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

### 2. Backend Setup

**Buka terminal baru:**

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start server
npm start
```

Backend API akan berjalan di `http://localhost:3001`

**Atau gunakan auto-reload:**
```bash
npm run dev  # Menggunakan nodemon
```

---

## 🗺️ Mengaktifkan Peta (Important!)

### Leaflet Configuration

Peta sudah dikonfigurasi di `/index.html` dengan:

```html
<!-- Leaflet CSS -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />

<!-- Leaflet JS -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
```

### Map Features Yang Sudah Aktif:

✅ **Scroll Wheel Zoom** - Scroll mouse untuk zoom in/out
✅ **Double Click Zoom** - Double click untuk zoom in
✅ **Touch Zoom** - Pinch gesture di mobile
✅ **Drag Pan** - Drag untuk menggeser peta
✅ **Layer Switching** - Ganti antara Street/Satellite/Topo

### Troubleshooting Peta:

Jika peta tidak muncul:

1. **Buka Browser Console** (F12)
2. **Check Leaflet loaded:**
   ```javascript
   console.log(window.L); // Should show Leaflet object
   ```
3. **Clear cache** dan reload (Ctrl+Shift+R)
4. **Pastikan tidak ada ad-blocker** yang memblok tiles

---

## 🔧 Configuration

### Environment Variables

Copy file `.env.example` ke `.env`:

```bash
cp .env.example .env
```

Edit `.env` sesuai kebutuhan:

```env
# API URL
VITE_API_URL=http://localhost:3001/api

# Map Settings
VITE_MAP_DEFAULT_CENTER_LAT=-6.2088
VITE_MAP_DEFAULT_CENTER_LNG=106.8456
VITE_MAP_DEFAULT_ZOOM=11
```

---

## 👤 Login Credentials

### Administrator Account
```
Username: admin
Password: admin123
```
**Access:** Full CRUD operations pada semua data

### User Account
```
Username: user
Password: user123
```
**Access:** Read-only, hanya dapat melihat data

---

## 🌐 API Integration

### Using API in Frontend

Import API service:

```typescript
import { permitsAPI, eiaAPI, satelliteAPI } from './services/api';

// Get all permits
const permits = await permitsAPI.getAll();

// Create new permit (admin only)
await permitsAPI.create({
  name: 'New Site',
  company: 'PT Example',
  location: [-6.2088, 106.8456],
  area: 25,
  status: 'pending',
  // ...
});
```

### API Endpoints

#### Authentication
```
POST /api/auth/login
Body: { username, password }
Response: { success, role, token }
```

#### Permits
```
GET    /api/permits
GET    /api/permits/:id
POST   /api/permits
PUT    /api/permits/:id
DELETE /api/permits/:id
```

#### EIA Reports
```
GET    /api/eia-reports
POST   /api/eia-reports
PUT    /api/eia-reports/:id
DELETE /api/eia-reports/:id
```

#### Satellite Data
```
GET    /api/satellite-data
POST   /api/satellite-data
PUT    /api/satellite-data/:id
DELETE /api/satellite-data/:id
```

---

## 🎨 Tema Konsisten

Semua halaman menggunakan tema yang sama:

### Colors
- **Primary:** Blue (#3b82f6)
- **Secondary:** Emerald (#10b981)
- **Success:** Green (#22c55e)
- **Warning:** Yellow (#eab308)
- **Error:** Red (#ef4444)

### Typography
- **Font Family:** Inter
- **Headings:** Medium weight (500)
- **Body:** Normal weight (400)

### Components
- **Cards:** White background, rounded-2xl, shadow-lg
- **Buttons:** Rounded-xl with gradient or solid colors
- **Inputs:** Border-2, rounded-xl, focus states

Lihat `/styles/theme.ts` untuk konfigurasi lengkap.

---

## 📱 Features Overview

### 🏠 Landing Page
- Hero section dengan CTA
- Features showcase
- Statistics display
- "Pelajari Lebih Lanjut" modal

### 🔐 Login Page
- Dual role selection (Admin/User)
- Animated background
- Form validation
- Remember credentials

### 📊 Dashboard
- Real-time statistics cards
- Interactive map dengan markers
- EIA status overview
- Charts & graphs

### 🗺️ One Map Policy
- Integrated spatial data
- Multiple mining sites
- Export functionality
- Layer controls

### 🌍 Environmental Monitoring

**EIA Module:**
- Assessment scores
- Air/Water quality
- Noise levels
- Soil condition

**Satellite Monitoring:**
- Land cover analysis
- Change detection
- Alert system
- Time series data

**Land Use Mapping:**
- Classification by category
- Distribution charts
- Export maps

**NDVI Analysis:**
- Vegetation health index
- Trend monitoring
- Critical area detection
- Color-coded scale

**Multitemporal Imagery:**
- Date selection
- Band switching (RGB, NIR, NDVI)
- Cloud coverage info
- Timeline navigation

### ⚙️ Admin Panel (Admin Only)
- CRUD operations for permits
- Add/Edit/Delete mining sites
- Interactive map pin selection
- Search & filter

---

## 🚀 Production Deployment

### Frontend (Vercel/Netlify)

1. **Build project:**
   ```bash
   npm run build
   ```

2. **Deploy `dist` folder** ke hosting pilihan

3. **Set environment variables:**
   ```
   VITE_API_URL=https://your-api-domain.com/api
   ```

### Backend (Railway/Heroku/VPS)

1. **Push backend folder** ke hosting

2. **Set environment:**
   ```
   PORT=3001
   NODE_ENV=production
   ```

3. **Install dependencies:**
   ```bash
   cd backend && npm install --production
   ```

4. **Start server:**
   ```bash
   npm start
   ```

### Database (Production)

Ganti in-memory storage dengan database:

**MongoDB:**
```javascript
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI);
```

**PostgreSQL:**
```javascript
const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});
```

---

## 🐛 Troubleshooting

### Peta Tidak Muncul

**Problem:** Peta area kosong/abu-abu

**Solutions:**
1. Check browser console untuk error
2. Pastikan Leaflet CDN ter-load
3. Clear browser cache (Ctrl+Shift+R)
4. Disable ad-blocker
5. Check internet connection

### API Connection Failed

**Problem:** Frontend tidak bisa connect ke backend

**Solutions:**
1. Pastikan backend server berjalan di port 3001
2. Check `VITE_API_URL` di `.env`
3. Pastikan CORS enabled di backend
4. Check network tab di browser DevTools

### Build Error

**Problem:** npm run build gagal

**Solutions:**
1. Delete `node_modules` dan reinstall:
   ```bash
   rm -rf node_modules
   npm install
   ```
2. Clear npm cache:
   ```bash
   npm cache clean --force
   ```
3. Update dependencies:
   ```bash
   npm update
   ```

---

## 📞 Support

Untuk pertanyaan dan bantuan lebih lanjut:
- Check documentation di `/README.md`
- Review code comments
- Check browser console untuk errors

---

## ✅ Checklist Setup

- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] Frontend running (port 5173)
- [ ] Backend running (port 3001)
- [ ] `.env` file configured
- [ ] Peta muncul dengan baik
- [ ] Scroll zoom berfungsi
- [ ] Login berhasil (admin/user)
- [ ] CRUD operations berfungsi (admin)
- [ ] Semua halaman tema konsisten

---

🎉 **Selamat! Platform Urban Mining GIS siap digunakan!**
