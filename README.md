# SaranKu TJP — Aplikasi Pengaduan Sarana Sekolah

Aplikasi web untuk menyampaikan pengaduan dan aspirasi terkait sarana dan prasarana SMK TJP. Dibuat sebagai proyek **UKK (Ujian Kompetensi Keahlian) Paket 3 — Rekayasa Perangkat Lunak**.

## Fitur Utama

- **Siswa** dapat mendaftar, login, dan mengirim aspirasi/pengaduan tentang fasilitas sekolah
- **Admin** dapat mengelola aspirasi (ubah status, beri tanggapan) dan mengelola kategori
- Upload foto opsional pada setiap aspirasi (maks. 2MB, format JPG/PNG)
- Filter dan pencarian aspirasi berdasarkan status, kategori, tanggal, dll.
- **Chatbot AI** (Puter.js) pada sisi siswa untuk membantu mengirim dan mengecek aspirasi
- Desain **Neo-Brutalism** dengan palet warna merah dan krem

## Tech Stack

| Komponen | Teknologi |
|----------|-----------|
| Backend | Laravel 12 (PHP) |
| Frontend | React 19 (Vite) |
| Autentikasi | Laravel Sanctum (Token-based) |
| Database | MySQL |
| Chatbot | Puter.js (gpt-4o-mini) |

## Prasyarat

- **PHP** >= 8.2
- **Composer**
- **Node.js** >= 18 & **npm**
- **MySQL** (pastikan sudah berjalan)

## Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/SChris-dev/ukk-aspirasi.git
cd ukk-aspirasi
```

### 2. Setup Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Edit file `.env` dan sesuaikan konfigurasi database:

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=db_aspirasi
DB_USERNAME=root
DB_PASSWORD=
```

Jalankan migrasi dan seeder:

```bash
php artisan migrate --seed
php artisan storage:link
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

## Menjalankan Aplikasi

Buka **dua terminal** secara bersamaan:

**Terminal 1 — Backend:**
```bash
cd backend
php artisan serve
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

Akses aplikasi di: **http://localhost:5173**

## Akun Default

| Role | Identifier | Password |
|------|-----------|----------|
| Admin | `admin` | `admin123` |
| Siswa | `1234567890` | `siswa123` |

## Kategori Bawaan

Ruang Kelas, Toilet, Laboratorium, Perpustakaan, Lapangan, Kantin, Koridor/Tangga, Lainnya

## Struktur Proyek

```
ukk-aspirasi/
├── backend/          # Laravel 12 API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── AuthController.php
│   │   │   │   ├── AspirasiController.php
│   │   │   │   ├── AdminAspirasiController.php
│   │   │   │   └── KategoriController.php
│   │   │   └── Middleware/
│   │   │       └── AdminMiddleware.php
│   │   └── Models/
│   │       ├── Admin.php
│   │       ├── Siswa.php
│   │       ├── Kategori.php
│   │       └── Aspirasi.php
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   └── routes/
│       └── api.php
├── frontend/         # React 19 SPA
│   ├── src/
│   │   ├── components/
│   │   │   ├── chatbot/       # ChatBubble, ChatPanel
│   │   │   ├── common/        # LoadingSpinner, StatusBadge
│   │   │   └── layouts/       # AuthLayout, StudentLayout, AdminLayout
│   │   ├── hooks/             # useAuth, useToast
│   │   ├── pages/
│   │   │   ├── admin/         # Dashboard, AspirasiList, AspirasiDetail, KategoriManage
│   │   │   ├── auth/          # Login, Register
│   │   │   └── student/       # Dashboard, AspirasiForm, AspirasiList, AspirasiDetail
│   │   └── services/          # api.js (Axios instance)
│   └── vite.config.js
└── README.md
```

## API Endpoints

### Autentikasi
| Method | Endpoint | Keterangan |
|--------|----------|------------|
| POST | `/api/login` | Login (admin/siswa) |
| POST | `/api/register-siswa` | Registrasi siswa baru |
| POST | `/api/logout` | Logout |
| GET | `/api/user` | Data user yang sedang login |

### Kategori
| Method | Endpoint | Keterangan |
|--------|----------|------------|
| GET | `/api/kategori` | Daftar semua kategori |
| POST | `/api/kategori` | Tambah kategori (admin) |
| PUT | `/api/kategori/{id}` | Edit kategori (admin) |
| DELETE | `/api/kategori/{id}` | Hapus kategori (admin) |

### Aspirasi — Siswa
| Method | Endpoint | Keterangan |
|--------|----------|------------|
| POST | `/api/aspirasi` | Kirim aspirasi baru |
| GET | `/api/aspirasi/me` | Daftar aspirasi saya |
| GET | `/api/aspirasi/{id}` | Detail aspirasi |

### Aspirasi — Admin
| Method | Endpoint | Keterangan |
|--------|----------|------------|
| GET | `/api/admin/aspirasi` | Semua aspirasi (dengan filter) |
| PUT | `/api/admin/aspirasi/{id}` | Update status & tanggapan |

## Lisensi

Proyek ini dibuat untuk keperluan UKK (Ujian Kompetensi Keahlian) SMK.
