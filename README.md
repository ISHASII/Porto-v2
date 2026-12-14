# 🌟 Ilham Saputra - Fullstack Developer Portfolio

Monorepo portofolio modern dengan arsitektur bersih:
- **Frontend**: Next.js 14 (App Router), React 18, CSS Modules, TypeScript.
- **Backend**: Golang, GORM ORM, PostgreSQL Database, RESTful API.

---

## 📁 Struktur Direktori Monorepo

```
Portofolio-new/
├── backend/                       # Backend Golang (REST API & Database)
│   ├── cmd/
│   │   ├── migrate/main.go        # Migration CLI (mirip: php artisan migrate)
│   │   └── seed/main.go           # Seeder CLI (mirip: php artisan db:seed)
│   ├── internal/
│   │   ├── config/                # Konfigurasi PostgreSQL & .env
│   │   ├── models/                # GORM Struct Models
│   │   └── seeder/                # Seeder data awal dari portfolioData
│   ├── .env                       # File konfigurasi koneksi DB
│   └── README.md
│
└── frontend/                      # Frontend Next.js 14
    ├── src/
    │   ├── app/                   # Next.js App Router (7 sections)
    │   ├── components/            # Komponen modular UI & SVG icons
    │   ├── context/               # ArtistContext (Dual Persona state)
    │   ├── data/                  # Static portfolio fallback data
    │   └── styles/                # CSS Modules & design tokens
    ├── public/                    # Aset statis gambar & logo
    ├── package.json
    └── tsconfig.json
```

---

## 🚀 Panduan Menjalankan Proyek

### 1. Menjalankan Backend (Golang & PostgreSQL)

Pastikan PostgreSQL lokal Anda aktif, lalu:

```bash
# 1. Masuk ke direktori backend
cd backend

# 2. Sesuaikan password database di backend/.env
# DB_PASSWORD=your_password

# 3. Jalankan migrasi tabel
go run cmd/migrate/main.go

# 4. Jalankan seeder data awal
go run cmd/seed/main.go
```

---

### 2. Menjalankan Frontend (Next.js)

```bash
# 1. Masuk ke direktori frontend
cd frontend

# 2. Jalankan development server
npm run dev
```

Buka browser di: **`http://localhost:3000`**

