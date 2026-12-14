# 🐘 Backend PostgreSQL Database & GORM Migrations / Seeders

Modul database backend Golang untuk portofolio Ilham Saputra, dirancang dengan workflow praktis mirip Laravel Artisan.

---

## 🛠️ Langkah Menjalankan Database

### 1. Pastikan PostgreSQL Lokal Anda Berjalan
Pastikan service PostgreSQL di komputer Anda sudah aktif (default port: `5432`).

### 2. Atur File Konfigurasi `.env`
Buka file `backend/.env` dan sesuaikan password PostgreSQL lokal Anda:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password   # <-- ganti dengan password postgres lokal Anda
DB_NAME=portfolio_db
DB_SSLMODE=disable
DB_TIMEZONE=Asia/Jakarta
```
*(Catatan: Jika database `portfolio_db` belum ada, sistem akan mencoba membuatnya secara otomatis).*

---

## 🚀 Perintah Migration & Seeder (Artisan-Style)

### A. Menjalankan Migrasi Skema Tabel (Mirip `php artisan migrate`)
Masuk ke folder `backend` di terminal, lalu jalankan:
```bash
cd backend
go run cmd/migrate/main.go
```
Perintah ini akan membuat seluruh 8 tabel di PostgreSQL lokal:
- `users` (Akun Administrator)
- `profiles` (Data Hero & About Me)
- `educations` (Riwayat Pendidikan & IPK)
- `tech_categories` (Kategori Tech Stack)
- `tech_stacks` (Daftar Skill & Teknologi)
- `experiences` (Pengalaman Karier)
- `projects` (Showcase Proyek)
- `contact_messages` (Inbox Pesan Kontak)

---

### B. Menjalankan Seeder Data Awal (Mirip `php artisan db:seed`)
Setelah migrasi sukses, isi seluruh data bawaan portofolio dan akun admin dengan:
```bash
go run cmd/seed/main.go
```
Data yang dimasukkan:
- **Akun Admin Default**:
  - **Username**: `admin`
  - **Password**: `password123` (dienkripsi dengan Bcrypt)
- **Profile & Hero Persona**: Biodata, dual avatar (dev & designer), availability status, kontak sosial.
- **Education**: Riwayat kuliah S.Kom Cum Laude, skripsi, dan fokus keilmuan.
- **Tech Stack**: 4 Kategori & 7 skill unggulan.
- **Experience**: 2 riwayat pengalaman software engineer & magang.
- **Projects**: 3 karya showcase lengkap dengan tag & YouTube demo ID.
- **Sample Message**: Contoh pesan masuk recruiter di inbox.

