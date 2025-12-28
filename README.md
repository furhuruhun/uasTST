# Layanan Inti - Book Review Service

## Deskripsi
Microservice (API) ini menangani data ulasan, rating, dan metadata buku. Dirancang dengan struktur data yang detail untuk mendukung analisis sentimen sederhana.

## Informasi Server
- **IP Address**: sesuaikan dengan server (Tailscale)
- **Port**: `8001`
- **Tech Stack**: Node.js (Express), Docker

## Authentication
Wajib menyertakan Header:

## Struktur Data (Kolom)
Data ulasan memiliki kolom detail berikut:
- `id`, `book_id` (Relasi), `reviewer`
- `rating` (Float 1-5), `comment` (Text)
- `tags` (Array Strings), `helpful_count` (Int)
- `contains_spoiler` (Boolean)

## Endpoint API
1. **GET /** (Public)
   - Cek status layanan.
2. **GET /reviews** (Private)
   - Mengambil semua data ulasan.
3. **GET /reviews/book/:bookId** (Private)
   - Mengambil ulasan spesifik untuk ID buku tertentu (Contoh: `/reviews/book/101`).
4. **POST /reviews** (Private)
   - Menambah ulasan baru.

## Cara Deploy
1. Build: `docker build -t service-review .`
2. Run: `docker run -d -p 8001:3000 --memory="200m" service-review`