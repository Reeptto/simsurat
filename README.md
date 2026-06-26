# SIM SURAT - Sistem Informasi Manajemen Surat

Sistem Informasi Manajemen Surat untuk pengelolaan surat masuk dan keluar secara digital.

## Persyaratan Sistem
- PHP >= 8.2
- Composer
- Node.js & NPM
- SQLite (default) atau MySQL/PostgreSQL

## Panduan Instalasi (Fresh Install)

Ikuti langkah-langkah berikut untuk menginstal proyek ini di perangkat baru:

### 1. Clone Repository
```bash
git clone <repository-url>
cd simsurat
```

### 2. Instalasi Dependensi
Anda bisa menggunakan command shortcut yang telah disediakan di `composer.json`:
```bash
composer run setup
```

**ATAU** lakukan secara manual:

```bash
# Install dependensi PHP
composer install

# Copy file environment
cp .env.example .env

# Generate application key
php artisan key:generate

# Buat database SQLite (jika menggunakan sqlite)
touch database/database.sqlite

# Jalankan migrasi dan seeder
php artisan migrate --seed

# Install dependensi JS dan build asset
npm install
npm run build
```

### 3. Jalankan Aplikasi
```bash
php artisan serve
# Lalu buka http://localhost:8000 di browser
```

## Akun Default (Seeder)
Setelah menjalankan `php artisan migrate --seed`, Anda dapat login dengan:
- **Email:** `admin@example.com`
- **Password:** `password`

## Fitur Utama
- Manajemen Surat Masuk
- Manajemen Surat Keluar dengan Workflow Approval
- Disposisi Surat
- Tindak Lanjut Surat
- Export PDF & Excel
- QR Code Stamping
