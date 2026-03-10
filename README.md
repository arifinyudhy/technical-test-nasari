# PT XYZ - Inventory Management System

Sistem manajemen inventori kendaraan bekas untuk PT XYZ.

## Fitur

- ✅ Tampilan tabel produk dengan ID otomatis
- ✅ CRUD (Create, Read, Update, Delete) produk
- ✅ Pencarian berdasarkan merek produk
- ✅ Sinkronisasi dengan database SQLite
- ✅ Dibangun dengan Next.js dan React

## Instalasi

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Buka [http://localhost:3000](http://localhost:3000) di browser.

## Teknologi

- **Frontend**: React.js (Next.js 14)
- **Backend**: Next.js API Routes
- **Database**: SQLite (better-sqlite3)
- **Language**: TypeScript

## Struktur Database

Tabel: `products`
- id (INTEGER PRIMARY KEY AUTOINCREMENT)
- merek (TEXT) - Merek kendaraan
- jenis (TEXT) - Jenis kendaraan (SUV, Sedan, dll)
- stok (INTEGER) - Jumlah stok
- harga (REAL) - Harga kendaraan
- keterangan (TEXT) - Keterangan produk
- created_at (DATETIME)
