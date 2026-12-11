# Sistem Manajemen dan Perhitungan Tagihan Listrik serta Denda Pelanggan

Aplikasi berbasis console (CLI) menggunakan **TypeScript** untuk mengelola pencatatan pemakaian listrik bulanan, menghitung tarif dasar berdasarkan golongan daya, denda keterlambatan, diskon hemat energi, serta operasi lengkap **CRUD (Create, Read, Update, Delete)** dan **Search & Filter**.

---

## Cara Instalasi dan Menjalankan Program

Pastikan **Node.js** dan **npm** sudah terinstal di komputer Anda, lalu jalankan perintah berikut di terminal:

1. **Clone repository ini:**
   ```bash
   git clone [https://github.com/rifkifirdaus569-c/Repository_Kelompok_5.git](https://github.com/rifkifirdaus569-c/Repository_Kelompok_5.git)
   cd Repository_Kelompok_5
   ```

2. **Instal seluruh dependensi (`typescript`, `ts-node`, `readline-sync`):**
   ```bash
   npm install
   ```

3. **Jalankan program secara langsung menggunakan `ts-node`:**
   ```bash
   npx ts-node src/index.ts
   ```
   *(Atau compile terlebih dahulu menggunakan `npx tsc` lalu jalankan `node dist/index.js`)*

---

## Daftar Fitur Utama

1. **Tambah Data Tagihan Baru (`Create`):** Input data pelanggan tervalidasi (anti-kosong, anti-NaN, anti-negatif), pembuatan ID unik otomatis (`PLG-00X`), perhitungan tarif golongan (`R1 900 VA`, `R2 1300 VA`, `B1 2200 VA`), kategori pemakaian (`Hemat`, `Normal`, `Tinggi`), denda keterlambatan, potongan/diskon, dan penyimpanan ke array menggunakan `push()`.
2. **Tampilkan Seluruh Data & Detail Struk (`Read`):** Menampilkan seluruh daftar tagihan pelanggan dalam tabel rapi beserta ringkasan statistik rata-rata pemakaian, serta menampilkan struk detail per ID pelanggan menggunakan `find()`.
3. **Ubah Data Tagihan (`Update`):** Memperbarui data pelanggan berdasarkan ID dengan opsi melewati kolom yang tidak diubah dan penghitungan ulang komponen biaya secara otomatis.
4. **Hapus Data Tagihan (`Delete`):** Menghapus data berdasarkan ID menggunakan `findIndex()` dan `splice()` yang dilengkapi validasi konfirmasi `(Y/N)`.
5. **Cari & Filter Tagihan (`Search`):** Pencarian berdasarkan kata kunci nama atau ID pelanggan (*case-insensitive*) yang dikombinasikan dengan filter golongan daya atau status pembayaran menggunakan `filter()` dan percabangan bersarang (*nested `if`*) 3 tingkat.

---

## Anggota Kelompok & Pembagian Tugas (Kelas T1-E — Kelompok 5)

| Nama & NIM | Akun GitHub | Fitur / Bagian Kode & Dokumentasi yang Dikerjakan | Tautan Pull Request Utama |
|---|---|---|---|
| **Arsyad Dhiyaul Haq**<br>NIM: 263140701111076 | [@arsyadarttz](https://github.com/arsyadarttz) | Koordinator pembagian tugas tim, setup awal repository & struktur `interface TagihanListrik` serta seed data, kerangka Menu Utama (`while` loop & `switch`), fitur **Create** (`tambahTagihan`, `generateIdUnik`, `push`), penanganan kasus tepi data kosong pada CRUD & Search, perancangan **Flowchart Menu Utama & Create**, serta penyusunan **Laporan Akhir & dokumentasi `README.md`**. | [Pull Request #22](https://github.com/rifkifirdaus569-c/Repository_Kelompok_5/pull/22) |
| **Meisa Khairunisa**<br>NIM: 263140707111019 | [@meisakhairunisameisa-svg](https://github.com/meisakhairunisameisa-svg) | Implementasi validasi input bertingkat (`inputTeksValid`, `inputAngkaValid`, `cekIdDuplikat`), fitur **Read** (`tampilkanSemuaTagihan`, `tampilkanDetailTagihan`), fitur **Update** (`ubahTagihan` dengan hitung ulang otomatis), pemenuhan operator aritmatika/compound, serta perancangan **Flowchart Validasi Input, Read & Update**. | [Pull Request #21](https://github.com/rifkifirdaus569-c/Repository_Kelompok_5/pull/21) |
| **Muhammad Rifqi Firdaus**<br>NIM: 263140700111019 | [@rifkifirdaus569-c](https://github.com/rifkifirdaus569-c) | Pengelolaan repository Public utama, fungsi penentuan tarif (`prosesGolonganDanTarif`) & format mata uang (`formatRupiah`), fitur **Delete** (`hapusTagihan` dengan `findIndex`, `splice`, konfirmasi `Y/N`), fitur **Search** (`cariTagihan` dengan `filter` & *nested `if`* 3 tingkat), serta perancangan **Flowchart Delete & Search**. | [Pull Request #20](https://github.com/rifkifirdaus569-c/Repository_Kelompok_5/pull/20) |