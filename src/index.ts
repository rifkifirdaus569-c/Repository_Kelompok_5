import * as readlineSync from 'readline-sync';

// 1. DEFINISI STRUKTUR DATA (Sesuai BAB I Sub-bab 1.1 Laporan)
interface TagihanListrik {
  id: string;
  namaPelanggan: string;
  golonganDaya: string;
  pemakaianKWh: number;
  kategoriPemakaian: string;
  isTerlambat: boolean;
  hariTerlambat: number;
  biayaDasar: number;
  denda: number;
  potongan: number;
  totalBayar: number;
}

// 2. DATA AWAL (Seed Data minimal 5 data pelanggan)
let daftarTagihan: TagihanListrik[] = [
  {
    id: 'PLG-001',
    namaPelanggan: 'Mas Rusdi',
    golonganDaya: 'R1 (900 VA)',
    pemakaianKWh: 120,
    kategoriPemakaian: 'Hemat',
    isTerlambat: false,
    hariTerlambat: 0,
    biayaDasar: 162240,
    denda: 0,
    potongan: 16224,
    totalBayar: 146016
  },
  {
    id: 'PLG-002',
    namaPelanggan: 'Si imut',
    golonganDaya: 'R2 (1300 VA)',
    pemakaianKWh: 250,
    kategoriPemakaian: 'Normal',
    isTerlambat: true,
    hariTerlambat: 3,
    biayaDasar: 361175,
    denda: 15000,
    potongan: 0,
    totalBayar: 376175
  },
  {
    id: 'PLG-003',
    namaPelanggan: 'Kesatria',
    golonganDaya: 'B1 (2200 VA)',
    pemakaianKWh: 450,
    kategoriPemakaian: 'Tinggi',
    isTerlambat: false,
    hariTerlambat: 0,
    biayaDasar: 650115,
    denda: 0,
    potongan: 25000,
    totalBayar: 625115
  },
  {
    id: 'PLG-004',
    namaPelanggan: 'Anya',
    golonganDaya: 'R1 (900 VA)',
    pemakaianKWh: 95,
    kategoriPemakaian: 'Hemat',
    isTerlambat: false,
    hariTerlambat: 0,
    biayaDasar: 128440,
    denda: 0,
    potongan: 12844,
    totalBayar: 115596
  },
  {
    id: 'PLG-005',
    namaPelanggan: 'Mas Levi',
    golonganDaya: 'R2 (1300 VA)',
    pemakaianKWh: 310,
    kategoriPemakaian: 'Normal',
    isTerlambat: true,
    hariTerlambat: 7,
    biayaDasar: 447857,
    denda: 35000,
    potongan: 0,
    totalBayar: 482857
  }
];

// 3. KERANGKA FUNGSI BERTIPE (Bagian Arsyad: Create & Helper Hitung)
function hitungBiayaDasar(kwh: number, tarif: number): number {
  return kwh * tarif;
}
// SUB-FITUR 1 (Bagian Meisa): Validasi Input Sesuai Flowchart 2 (1/3)
function inputTeksValid(pesan: string): string {
  while (true) {
    const input: string = readlineSync.question(pesan).trim();
    if (input === '') {
      console.log('Input tidak boleh kosong!');
      continue;
    }
    return input;
  }
}

function inputAngkaValid(pesan: string, min: number, max?: number): number {
  while (true) {
    const mentah: string = readlineSync.question(pesan).trim();
    if (mentah === '') {
      console.log('Input tidak boleh kosong!');
      continue;
    }

    const angka: number = Number(mentah);
    if (isNaN(angka)) {
      console.log('Pemakaian, golongan, status, hari harus berupa angka!');
      continue;
    }

    if (angka < min || (max !== undefined && angka > max)) {
      console.log('Nilai tidak boleh negatif / di luar rentang yang diizinkan!');
      continue;
    }

    return angka;
  }
}

function cekIdDuplikat(id: string): boolean {
    for (let i = 0; i < daftarTagihan.length; i++) {
        const tagihan = daftarTagihan[i];

        if (tagihan && tagihan.id.toUpperCase() === id.toUpperCase()) {
            return true;
        }
    }

    return false;
}

// SUB-FITUR 2 (Bagian Rifki): Penentuan Golongan, Tarif (Switch 1), dan Biaya Dasar
function prosesGolonganDanTarif(pilihanGolongan: number): { golonganDaya: string; tarifPerKWh: number } {
  switch (pilihanGolongan) {
    case 1:
      return { golonganDaya: 'R1 (900 VA)', tarifPerKWh: 1352 };
    case 2:
      return { golonganDaya: 'R2 (1300 VA)', tarifPerKWh: 1444 };
    case 3:
      return { golonganDaya: 'B1 (2200 VA)', tarifPerKWh: 1600 };
    default:
      return { golonganDaya: 'R1 (900 VA)', tarifPerKWh: 1352 };
  }
}

// SUB-FITUR 3 (Bagian Arsyad): Alur Utama Create Data & Operasi Push
function generateIdUnik(): string {
  let nomor: number = daftarTagihan.length + 1;
  while (true) {
    const kandidatId: string = `PLG-${String(nomor).padStart(3, '0')}`;
    if (!cekIdDuplikat(kandidatId)) {
      return kandidatId;
    }
    nomor++;
  }
}

function tambahTagihan(): void {
  console.log('\n=== TAMBAH DATA TAGIHAN LISTRIK BARU ===');

  // 1. Input Data Pelanggan (Sesuai urutan Flowchart 2 1/3)
  const namaPelanggan: string = inputTeksValid('Masukkan Nama Pelanggan: ');

  console.log('Pilih Golongan Daya: 1 = R1 (900 VA), 2 = R2 (1300 VA), 3 = B1 (2200 VA)');
  const pilihanGolongan: number = inputAngkaValid('Masukkan Golongan Daya (1/2/3): ', 1, 3);

  const pemakaianKWh: number = inputAngkaValid('Masukkan Pemakaian Listrik (kWh): ', 0);

  console.log('Status Pembayaran: 1 = Tepat Waktu, 2 = Terlambat');
  const statusPembayaran: number = inputAngkaValid('Masukkan Status Pembayaran (1/2): ', 1, 2);

  let isTerlambat: boolean = false;
  let hariTerlambat: number = 0;
  if (statusPembayaran === 2) {
    isTerlambat = true;
    hariTerlambat = inputAngkaValid('Masukkan Jumlah Hari Keterlambatan (minimal 1): ', 1);
  }

  // 2. Tentukan Golongan Daya, Tarif, dan Biaya Dasar
  const { golonganDaya, tarifPerKWh } = prosesGolonganDanTarif(pilihanGolongan);
  const biayaDasar: number = hitungBiayaDasar(pemakaianKWh, tarifPerKWh);

  // 3. Lanjutan Perhitungan Kategori, Denda, Potongan & Total Bayar
  let kategoriPemakaian: string = 'Normal';
  if (pemakaianKWh < 150) {
    kategoriPemakaian = 'Hemat';
  } else if (pemakaianKWh > 350) {
    kategoriPemakaian = 'Tinggi';
  }

  const denda: number = isTerlambat ? hariTerlambat * 5000 : 0;
  let potongan: number = 0;
  if (!isTerlambat && kategoriPemakaian === 'Hemat') {
    potongan = Math.round(biayaDasar * 0.10);
  } else if (!isTerlambat && kategoriPemakaian === 'Tinggi') {
    potongan = 25000;
  }

  const totalBayar: number = biayaDasar + denda - potongan;
  const idBaru: string = generateIdUnik();

  // 4. Simpan ke Array menggunakan operasi push
  const tagihanBaru: TagihanListrik = {
    id: idBaru,
    namaPelanggan,
    golonganDaya,
    pemakaianKWh,
    kategoriPemakaian,
    isTerlambat,
    hariTerlambat,
    biayaDasar,
    denda,
    potongan,
    totalBayar
  };

  daftarTagihan.push(tagihanBaru);

  console.log('\n[SUKSES] Data tagihan baru berhasil ditambahkan!');
  console.log(`ID Pelanggan : ${tagihanBaru.id}`);
  console.log(`Nama         : ${tagihanBaru.namaPelanggan}`);
  console.log(`Golongan     : ${tagihanBaru.golonganDaya}`);
  console.log(`Biaya Dasar  : Rp ${tagihanBaru.biayaDasar.toLocaleString('id-ID')}`);
  console.log(`Total Bayar  : Rp ${tagihanBaru.totalBayar.toLocaleString('id-ID')}`);
}
// Helper format mata uang Rupiah untuk fitur Read (Bagian Rifki)
function formatRupiah(nominal: number): string {
  return `Rp ${nominal.toLocaleString('id-ID')}`;
}
// KERANGKA FUNGSI BERTIPE (Bagian Meisa: Read & Update)
function tampilkanSemuaTagihan(): void {
  console.log('\n=========================================================================================================');
  console.log('                                 DAFTAR SELURUH TAGIHAN LISTRIK PELANGGAN');
  console.log('=========================================================================================================');
  if (daftarTagihan.length === 0) {
  console.log('[INFO] Belum Ada Data Tagihan yang tersimpan dalam sistem.');
  readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
  return;
}
  console.log('ID       | Nama Pelanggan       | Golongan       | Pemakaian | Status        | Total Bayar');
  console.log('---------------------------------------------------------------------------------------------------------');

  let totalSeluruhTagihan: number = 0;

  daftarTagihan.forEach((tagihan: TagihanListrik) => {
    const statusTeks: string = tagihan.isTerlambat
      ? `Terlambat (${tagihan.hariTerlambat}h)`
      : 'Tepat Waktu';

    const idKolom: string = tagihan.id.padEnd(8);
    const namaKolom: string = tagihan.namaPelanggan.padEnd(20);
    const golonganKolom: string = tagihan.golonganDaya.padEnd(14);
    const kwhKolom: string = `${tagihan.pemakaianKWh} kWh`.padEnd(9);
    const statusKolom: string = statusTeks.padEnd(13);
    const totalKolom: string = `Rp ${tagihan.totalBayar.toLocaleString('id-ID')}`;

    console.log(`${idKolom} | ${namaKolom} | ${golonganKolom} | ${kwhKolom} | ${statusKolom} | ${totalKolom}`);
    totalSeluruhTagihan += tagihan.totalBayar;
  });

  console.log('---------------------------------------------------------------------------------------------------------');
  console.log(`Jumlah Pelanggan     : ${daftarTagihan.length} orang`);
  console.log(`Total Seluruh Tagihan: Rp ${totalSeluruhTagihan.toLocaleString('id-ID')}`);
  console.log('=========================================================================================================');
  readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
}

function tampilkanDetailTagihan(): void {
  console.log('\n======================================================');
  console.log('         STRUK DETAIL TAGIHAN LISTRIK PELANGGAN');
  console.log('======================================================');

  const idDicari: string = inputTeksValid('Masukkan ID Pelanggan (contoh: PLG-001): ');

  const dataDitemukan: TagihanListrik | undefined = daftarTagihan.find(
    (item: TagihanListrik) => item.id.toUpperCase() === idDicari.toUpperCase()
  );

  if (!dataDitemukan) {
    console.log(`[ERROR] Data tagihan dengan ID "${idDicari.toUpperCase()}" tidak ditemukan!`);
    readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
    return;
  }

  const statusPembayaran: string = dataDitemukan.isTerlambat
    ? `Terlambat (${dataDitemukan.hariTerlambat} hari)`
    : 'Tepat Waktu';

  console.log('------------------------------------------------------');
  console.log(`ID Pelanggan       : ${dataDitemukan.id}`);
  console.log(`Nama Pelanggan     : ${dataDitemukan.namaPelanggan}`);
  console.log(`Golongan Daya      : ${dataDitemukan.golonganDaya}`);
  console.log(`Pemakaian Listrik  : ${dataDitemukan.pemakaianKWh} kWh (${dataDitemukan.kategoriPemakaian})`);
  console.log(`Status Pembayaran  : ${statusPembayaran}`);
  console.log('------------------------------------------------------');
  console.log(`Biaya Dasar        : Rp ${dataDitemukan.biayaDasar.toLocaleString('id-ID')}`);
  console.log(`Denda Keterlambatan: Rp ${dataDitemukan.denda.toLocaleString('id-ID')}`);
  console.log(`Potongan / Diskon  : - Rp ${dataDitemukan.potongan.toLocaleString('id-ID')}`);
  console.log('------------------------------------------------------');
  console.log(`TOTAL BAYAR        : Rp ${dataDitemukan.totalBayar.toLocaleString('id-ID')}`);
  console.log('======================================================');
  readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
}

function ubahTagihan(): void {
  console.log('\n[INFO] Fitur Ubah Data Tagihan (Update) akan diimplementasikan pada Progress 5.');
}

// KERANGKA FUNGSI BERTIPE (Bagian Rifki: Delete & Search)
function hapusTagihan(): void {
  console.log('\n[INFO] Fitur Hapus Data Tagihan (Delete) akan diimplementasikan pada Progress 5.');
}

function cariTagihan(): void {
  console.log('\n[INFO] Fitur Cari & Filter Tagihan (Search) akan diimplementasikan pada Progress 6.');
}

// 4. FUNGSI MENU UTAMA & NAVIGASI (Looping + Seleksi Kondisi)
function tampilkanMenu(): void {
  let isBerjalan: boolean = true;

  while (isBerjalan) {
    console.log('\n======================================================');
    console.log('   SISTEM MANAJEMEN & PERHITUNGAN TAGIHAN LISTRIK');
    console.log('======================================================');
    console.log('1. Tambah Data Tagihan Baru (Create)');
    console.log('2. Tampilkan Semua Data Tagihan (Read All)');
    console.log('3. Tampilkan Struk Detail per ID (Read Detail)');
    console.log('4. Ubah Data Tagihan (Update)');
    console.log('5. Hapus Data Tagihan (Delete)');
    console.log('6. Cari & Filter Tagihan (Search)');
    console.log('0. Keluar Program');
    console.log('======================================================');

    const pilihanInput: string = readlineSync.question('Pilih menu (0-6): ').trim();
    const pilihanMenu: number = Number(pilihanInput);

    if (pilihanInput === '' || isNaN(pilihanMenu)) {
      console.log('[ERROR] Input tidak valid! Harap masukkan angka antara 0 sampai 6.');
      continue;
    }

    switch (pilihanMenu) {
      case 1:
        tambahTagihan();
        break;
      case 2:
        tampilkanSemuaTagihan();
        break;
      case 3:
        tampilkanDetailTagihan();
        break;
      case 4:
        ubahTagihan();
        break;
      case 5:
        hapusTagihan();
        break;
      case 6:
        cariTagihan();
        break;
      case 0:
        console.log('\nTerima kasih! Program manajemen tagihan listrik ditutup.');
        isBerjalan = false;
        break;
      default:
        console.log('[ERROR] Pilihan menu tidak tersedia! Silakan pilih angka 0 sampai 6.');
        break;
    }
  }
}

// Menjalankan aplikasi utama
tampilkanMenu();