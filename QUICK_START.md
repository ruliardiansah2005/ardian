# ⚡ Quick Start - Urban Mining GIS Platform

## 🎯 Mulai dalam 3 Langkah

### 1️⃣ Install & Run Frontend
```bash
npm install
npm run dev
```
Buka: `http://localhost:5173`

### 2️⃣ Install & Run Backend
**Terminal baru:**
```bash
cd backend
npm install
npm start
```
API: `http://localhost:3001`

### 3️⃣ Login ke Platform
```
Admin: admin / admin123
User:  user / user123
```

---

## 🗺️ Cara Menggunakan Peta

### Zoom In/Out:
- **Scroll mouse** - Langsung zoom dengan scroll wheel
- **Double click** - Zoom in cepat
- **Tombol +/-** - Zoom manual (pojok kiri)

### Navigasi:
- **Drag** - Geser peta dengan mouse
- **Touch** - Pinch zoom di mobile
- **Fullscreen** - Klik tombol fullscreen (pojok kanan atas)

### Layer Peta:
- **Street** - Peta jalan ESRI
- **Satellite** - Citra satelit
- **Topographic** - Peta topografi

### Interaksi:
- **Hover marker** - Preview info
- **Click marker** - Detail lengkap
- **Click peta (Admin)** - Pin lokasi baru

---

## 📱 Fitur Berdasarkan Role

### 👨‍💼 Admin (admin/admin123)
✅ Lihat semua data
✅ Tambah izin tambang baru
✅ Edit data existing
✅ Hapus data
✅ Akses Admin Panel
✅ Pin lokasi di peta

### 👤 User (user/user123)
✅ Lihat dashboard
✅ Lihat peta & lokasi
✅ Lihat laporan EIA
✅ Lihat data satelit
✅ Export data (view only)
❌ Tidak bisa edit/hapus

---

## 🎨 Halaman Yang Tersedia

| Halaman | URL | Deskripsi |
|---------|-----|-----------|
| Landing | `/` | Halaman utama |
| Login | `/login` | Login admin/user |
| Dashboard | `/dashboard` | Overview & statistik |
| One Map | `/onemap` | Peta terintegrasi |
| EIA | `/eia` | Environmental assessment |
| Satelit | `/satellite` | Monitoring satelit |
| Land Use | `/landuse` | Penggunaan lahan |
| NDVI | `/ndvi` | Vegetation index |
| Imagery | `/imagery` | Citra multitemporal |
| Admin Panel | `/admin` | Kelola data (admin only) |

---

## 🔧 Troubleshooting Cepat

### Peta Tidak Muncul?
```bash
# Cek di browser console (F12)
console.log(window.L) // Harus ada object

# Clear cache
Ctrl + Shift + R (Windows)
Cmd + Shift + R (Mac)
```

### Backend Error?
```bash
# Pastikan backend berjalan
cd backend
npm start

# Check port 3001
curl http://localhost:3001/api/health
```

### Build Error?
```bash
# Clean install
rm -rf node_modules
npm install
```

---

## 📊 API Endpoints (Backend)

```bash
# Login
POST /api/auth/login

# Permits
GET    /api/permits
POST   /api/permits
PUT    /api/permits/:id
DELETE /api/permits/:id

# EIA Reports
GET    /api/eia-reports
POST   /api/eia-reports
PUT    /api/eia-reports/:id

# Satellite Data
GET    /api/satellite-data
POST   /api/satellite-data
PUT    /api/satellite-data/:id
```

---

## 💡 Tips & Tricks

### 1. Scroll Zoom Sudah Aktif!
Tidak perlu klik tombol zoom, langsung scroll aja!

### 2. Layer Switching
Klik tombol layer di pojok kanan atas peta untuk ganti view

### 3. Pin Lokasi (Admin)
Di Admin Panel, klik peta untuk otomatis isi koordinat

### 4. Fullscreen Mode
Klik icon fullscreen untuk view peta penuh layar

### 5. Responsive Design
Bisa diakses dari desktop, tablet, atau mobile

---

## 🎓 Dokumentasi Lengkap

Untuk informasi lebih detail:

- **Setup Guide:** `/SETUP_GUIDE.md`
- **API Docs:** `/backend/API_DOCUMENTATION.md`
- **README:** `/README.md`
- **Backend:** `/backend/README.md`

---

## ✅ Checklist Sebelum Mulai

- [ ] Node.js v16+ installed
- [ ] Port 5173 available (frontend)
- [ ] Port 3001 available (backend)
- [ ] Browser modern (Chrome/Firefox/Edge)
- [ ] Internet connection (untuk map tiles)

---

## 🚀 Ready to Go!

```bash
# Terminal 1 - Frontend
npm install && npm run dev

# Terminal 2 - Backend  
cd backend && npm install && npm start
```

**Buka:** http://localhost:5173

**Login dengan:** admin / admin123

**Scroll peta untuk zoom!** 🗺️✨

---

## 📞 Need Help?

Jika ada masalah:
1. Check browser console (F12)
2. Check backend logs (terminal)
3. Review SETUP_GUIDE.md
4. Check API_DOCUMENTATION.md

**Semua fitur sudah siap pakai, termasuk scroll wheel zoom!** 🎉
