# Pelacak Tugas Kuliah - REST API (Mini Project 2)

REST API dengan Express.js, MySQL (MAMP), dan Prisma ORM 7. Frontend Mini Project 1 sekarang membaca dan menyimpan data ke database lewat `fetch()`.

## Tema
Category = **mata kuliah**, Item = **tugas**. Satu mata kuliah punya banyak tugas (relasi 1-to-N).

## Cara menjalankan
Prasyarat: Node.js 20.19 atau lebih baru, dan MAMP.

1. Buka MAMP, klik **Start**. Buka phpMyAdmin dan buat database `tugas_kuliah`
2. Salin `.env.example` menjadi `.env`, sesuaikan port/user/password MySQL MAMP
3. `npm install`
4. `npx prisma migrate dev --name init` (membuat tabel + folder migrations)
5. `npx prisma generate` (membuat Prisma Client di folder `generated/`)
6. `npm run seed` (mengisi 5 mata kuliah dan 20 tugas)
7. `npm run dev` (server di http://localhost:3000)
8. Buka `frontend/index.html` dengan Live Server

Catatan: Prisma 7 menghasilkan client berbentuk TypeScript, jadi server dijalankan dengan `tsx` (sudah ada di devDependencies).

## Endpoint
| Method | URL | Fungsi |
|---|---|---|
| GET | /api/categories | Semua mata kuliah (+ jumlah tugas) |
| GET | /api/categories/:id | Detail mata kuliah + tugasnya |
| POST | /api/categories | Tambah mata kuliah |
| PUT | /api/categories/:id | Ubah mata kuliah |
| DELETE | /api/categories/:id | Hapus mata kuliah (tugasnya ikut terhapus) |
| GET | /api/items | Semua tugas (+ mata kuliah). Filter: `?categoryId=1`, `?done=false` |
| GET | /api/items/:id | Detail tugas |
| POST | /api/items | Tambah tugas |
| PUT | /api/items/:id | Ubah tugas |
| DELETE | /api/items/:id | Hapus tugas |

Body tugas: `{ "title": "...", "deadline": "2026-12-31", "categoryId": 1, "note": "...", "done": false }`

Jawaban sukses: `{ "success": true, "message": "...", "data": ... }`
Jawaban error: `{ "success": false, "message": "..." }`

## Pengujian
Import `postman_collection.json` ke Postman, lalu jalankan semua request (ada tes positif dan negatif).
