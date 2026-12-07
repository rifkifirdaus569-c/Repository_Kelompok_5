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
  console.log(`Biaya Dasar  : ${formatRupiah(tagihanBaru.biayaDasar)}`);
  console.log(`Total Bayar  : ${formatRupiah(tagihanBaru.totalBayar)}`);
}

// Helper format mata uang Rupiah untuk fitur Read & Update (Bagian Rifki)
function formatRupiah(nominal: number): string {
  return `Rp ${nominal.toLocaleString('id-ID')}`;
}

// KERANGKA FUNGSI BERTIPE (Bagian Meisa: Read & Update)
function tampilkanSemuaTagihan(): void {
  console.log('\n===============================================================================================================');
  console.log('                                    DAFTAR SELURUH TAGIHAN LISTRIK PELANGGAN');
  console.log('===============================================================================================================');

  if (daftarTagihan.length === 0) {
    console.log('[INFO] Belum Ada Data Tagihan yang tersimpan dalam sistem.');
    readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
    return;
  }

  console.log('No | ID       | Nama Pelanggan       | Golongan       | Pemakaian | Status        | Total Bayar');

  let garisPembatas: string = '';
  for (let i: number = 0; i < 111; i++) {
    garisPembatas += '-';
  }
  console.log(garisPembatas);

  let totalSeluruhTagihan: number = 0;

  daftarTagihan.forEach((tagihan: TagihanListrik, index: number) => {
    const statusTeks: string = tagihan.isTerlambat
      ? `Terlambat (${tagihan.hariTerlambat}h)`
      : 'Tepat Waktu';

    const noKolom: string = String(index + 1).padEnd(2);
    const idKolom: string = tagihan.id.padEnd(8);
    const namaKolom: string = tagihan.namaPelanggan.padEnd(20);
    const golonganKolom: string = tagihan.golonganDaya.padEnd(14);
    const kwhKolom: string = `${tagihan.pemakaianKWh} kWh`.padEnd(9);
    const statusKolom: string = statusTeks.padEnd(13);
    const totalKolom: string = formatRupiah(tagihan.totalBayar);

    console.log(`${noKolom} | ${idKolom} | ${namaKolom} | ${golonganKolom} | ${kwhKolom} | ${statusKolom} | ${totalKolom}`);
    totalSeluruhTagihan += tagihan.totalBayar;
  });

  console.log(garisPembatas);
  console.log(`Jumlah Pelanggan     : ${daftarTagihan.length} orang`);
  console.log(`Total Seluruh Tagihan: ${formatRupiah(totalSeluruhTagihan)}`);
 let totalKWh: number = 0;
daftarTagihan.forEach((t: TagihanListrik) => {
  totalKWh += t.pemakaianKWh;
});
let rataRataKWh: number = totalKWh;
rataRataKWh /= daftarTagihan.length;
const sisaBagiKWh: number = totalKWh % 100;

// Contoh penerapan compound -= dan *= pada simulasi estimasi pajak/potongan
let simulasiSaldo: number = totalSeluruhTagihan;
simulasiSaldo -= 0;
simulasiSaldo *= 1;

console.log(`Rata-rata Pemakaian  : ${rataRataKWh.toFixed(1)} kWh (Sisa modulo 100: ${sisaBagiKWh} kWh)`);
  console.log('===============================================================================================================');
  readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
}

function tampilkanDetailTagihan(): void {
  console.log('\n======================================================');
  console.log('         STRUK DETAIL TAGIHAN LISTRIK PELANGGAN');
  console.log('======================================================');

  if (daftarTagihan.length === 0) {
    console.log('[INFO] Belum Ada Data Tagihan yang tersimpan dalam sistem.');
    readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
    return;
  }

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
  console.log(`Biaya Dasar        : ${formatRupiah(dataDitemukan.biayaDasar)}`);
  console.log(`Denda Keterlambatan: ${formatRupiah(dataDitemukan.denda)}`);
  console.log(`Potongan / Diskon  : - ${formatRupiah(dataDitemukan.potongan)}`);
  console.log('------------------------------------------------------');
  console.log(`TOTAL BAYAR        : ${formatRupiah(dataDitemukan.totalBayar)}`);
  console.log('======================================================');
  readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
}

function ubahTagihan(): void {
  console.log('\n======================================================');
  console.log('            UBAH DATA TAGIHAN LISTRIK (UPDATE)');
  console.log('======================================================');
if (daftarTagihan.length === 0) {
  console.log('[INFO] Belum Ada Data Tagihan yang tersimpan dalam sistem.');
  readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
  return;
}
  const idDicari: string = inputTeksValid('Masukkan ID Pelanggan yang akan diubah (contoh: PLG-001): ');

  const dataLama: TagihanListrik | undefined = daftarTagihan.find(
    (item: TagihanListrik) => item.id.toUpperCase() === idDicari.toUpperCase()
  );

  if (!dataLama) {
    console.log(`[ERROR] Data tagihan dengan ID "${idDicari.toUpperCase()}" tidak ditemukan!`);
    readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
    return;
  }

  // Tampilkan data lama sebelum diubah
  console.log('\n--- DATA TAGIHAN SAAT INI ---');
  console.log(`ID Pelanggan      : ${dataLama.id}`);
  console.log(`Nama Pelanggan    : ${dataLama.namaPelanggan}`);
  console.log(`Golongan Daya     : ${dataLama.golonganDaya}`);
  console.log(`Pemakaian Listrik : ${dataLama.pemakaianKWh} kWh`);
  console.log(`Status Pembayaran : ${dataLama.isTerlambat ? `Terlambat (${dataLama.hariTerlambat} hari)` : 'Tepat Waktu'}`);
  console.log(`Total Bayar Lama  : ${formatRupiah(dataLama.totalBayar)}`);
  console.log('------------------------------------------------------');
  console.log('(Tekan Enter langsung pada kolom yang tidak ingin diubah)\n');

  // 1. Update Nama Pelanggan (opsional)
  const inputNamaBaru: string = readlineSync.question(`Nama Pelanggan baru [${dataLama.namaPelanggan}]: `).trim();
  const namaFinal: string = inputNamaBaru === '' ? dataLama.namaPelanggan : inputNamaBaru;

  // 2. Update Golongan Daya (opsional, tetap tervalidasi jika diisi)
  let golonganFinal: string = dataLama.golonganDaya;
  let tarifPerKWh: number = 1352;
  if (golonganFinal.startsWith('R2')) tarifPerKWh = 1444;
  else if (golonganFinal.startsWith('B1')) tarifPerKWh = 1600;

  while (true) {
    const inputGolBaru: string = readlineSync.question(
      `Golongan Daya baru (1=R1 900VA, 2=R2 1300VA, 3=B1 2200VA) [${dataLama.golonganDaya}]: `
    ).trim();

    if (inputGolBaru === '') {
      break;
    }

    const angkaGol: number = Number(inputGolBaru);
    if (isNaN(angkaGol) || angkaGol < 1 || angkaGol > 3) {
      console.log('[ERROR] Pilihan golongan harus angka 1, 2, atau 3!');
      continue;
    }

    const hasilGol = prosesGolonganDanTarif(angkaGol);
    golonganFinal = hasilGol.golonganDaya;
    tarifPerKWh = hasilGol.tarifPerKWh;
    break;
  }

  // 3. Update Pemakaian kWh (opsional, tetap tervalidasi jika diisi)
  let kwhFinal: number = dataLama.pemakaianKWh;
  while (true) {
    const inputKwhBaru: string = readlineSync.question(
      `Pemakaian Listrik kWh baru [${dataLama.pemakaianKWh}]: `
    ).trim();

    if (inputKwhBaru === '') {
      break;
    }

    const angkaKwh: number = Number(inputKwhBaru);
    if (isNaN(angkaKwh) || angkaKwh < 0) {
      console.log('[ERROR] Pemakaian kWh harus berupa angka dan tidak boleh negatif!');
      continue;
    }

    kwhFinal = angkaKwh;
    break;
  }

  // 4. Update Status Pembayaran & Hari Keterlambatan (opsional)
  let isTerlambatFinal: boolean = dataLama.isTerlambat;
  let hariTerlambatFinal: number = dataLama.hariTerlambat;

  while (true) {
    const statusTeksLama: string = dataLama.isTerlambat ? '2 (Terlambat)' : '1 (Tepat Waktu)';
    const inputStatusBaru: string = readlineSync.question(
      `Status Pembayaran baru (1=Tepat Waktu, 2=Terlambat) [${statusTeksLama}]: `
    ).trim();

    if (inputStatusBaru === '') {
      if (isTerlambatFinal) {
        while (true) {
          const inputHariBaru: string = readlineSync.question(
            `Jumlah Hari Keterlambatan baru (minimal 1) [${dataLama.hariTerlambat}]: `
          ).trim();
          if (inputHariBaru === '') break;
          const angkaHari: number = Number(inputHariBaru);
          if (isNaN(angkaHari) || angkaHari < 1) {
            console.log('[ERROR] Hari keterlambatan harus angka minimal 1!');
            continue;
          }
          hariTerlambatFinal = angkaHari;
          break;
        }
      }
      break;
    }

    const angkaStatus: number = Number(inputStatusBaru);
    if (isNaN(angkaStatus) || (angkaStatus !== 1 && angkaStatus !== 2)) {
      console.log('[ERROR] Status pembayaran harus angka 1 atau 2!');
      continue;
    }

    if (angkaStatus === 1) {
      isTerlambatFinal = false;
      hariTerlambatFinal = 0;
    } else {
      isTerlambatFinal = true;
      const defaultHari: number = dataLama.hariTerlambat > 0 ? dataLama.hariTerlambat : 1;
      while (true) {
        const inputHariBaru: string = readlineSync.question(
          `Jumlah Hari Keterlambatan baru (minimal 1) [${defaultHari}]: `
        ).trim();
        if (inputHariBaru === '') {
          hariTerlambatFinal = defaultHari;
          break;
        }
        const angkaHari: number = Number(inputHariBaru);
        if (isNaN(angkaHari) || angkaHari < 1) {
          console.log('[ERROR] Hari keterlambatan harus angka minimal 1!');
          continue;
        }
        hariTerlambatFinal = angkaHari;
        break;
      }
    }
    break;
  }

  // Hitung ulang seluruh komponen tagihan (konsisten dengan tambahTagihan)
  const biayaDasarBaru: number = hitungBiayaDasar(kwhFinal, tarifPerKWh);

  let kategoriBaru: string = 'Normal';
  if (kwhFinal < 150) {
    kategoriBaru = 'Hemat';
  } else if (kwhFinal > 350) {
    kategoriBaru = 'Tinggi';
  }

  const dendaBaru: number = isTerlambatFinal ? hariTerlambatFinal * 5000 : 0;
  let potonganBaru: number = 0;
  if (!isTerlambatFinal && kategoriBaru === 'Hemat') {
    potonganBaru = Math.round(biayaDasarBaru * 0.10);
  } else if (!isTerlambatFinal && kategoriBaru === 'Tinggi') {
    potonganBaru = 25000;
  }

  const totalBayarBaru: number = biayaDasarBaru + dendaBaru - potonganBaru;

  // Simpan perubahan ke objek dalam array
  dataLama.namaPelanggan = namaFinal;
  dataLama.golonganDaya = golonganFinal;
  dataLama.pemakaianKWh = kwhFinal;
  dataLama.kategoriPemakaian = kategoriBaru;
  dataLama.isTerlambat = isTerlambatFinal;
  dataLama.hariTerlambat = hariTerlambatFinal;
  dataLama.biayaDasar = biayaDasarBaru;
  dataLama.denda = dendaBaru;
  dataLama.potongan = potonganBaru;
  dataLama.totalBayar = totalBayarBaru;

  console.log('\n[SUKSES] Data tagihan berhasil diperbarui dan dihitung ulang!');
  console.log(`ID Pelanggan   : ${dataLama.id}`);
  console.log(`Nama Pelanggan : ${dataLama.namaPelanggan}`);
  console.log(`Golongan Daya  : ${dataLama.golonganDaya}`);
  console.log(`Pemakaian      : ${dataLama.pemakaianKWh} kWh (${dataLama.kategoriPemakaian})`);
  console.log(`Biaya Dasar    : ${formatRupiah(dataLama.biayaDasar)}`);
  console.log(`Denda          : ${formatRupiah(dataLama.denda)}`);
  console.log(`Potongan       : - ${formatRupiah(dataLama.potongan)}`);
  console.log(`Total Baru     : ${formatRupiah(dataLama.totalBayar)}`);
  console.log('======================================================');
  readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
}

// KERANGKA FUNGSI BERTIPE (Bagian Rifki: Delete & Search)
function hapusTagihan(): void {
  console.log('\n======================================================');
  console.log('           HAPUS DATA TAGIHAN LISTRIK (DELETE)');
  console.log('======================================================');
if (daftarTagihan.length === 0) {
  console.log('[INFO] Belum Ada Data Tagihan yang tersimpan dalam sistem.');
  readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
  return;
}
  const idDicari: string = inputTeksValid('Masukkan ID Pelanggan yang akan dihapus (contoh: PLG-001): ');

  const indexData: number = daftarTagihan.findIndex(
    (item: TagihanListrik) => item.id.toUpperCase() === idDicari.toUpperCase()
  );

  if (indexData === -1) {
    console.log(`[ERROR] Data tagihan dengan ID "${idDicari.toUpperCase()}" tidak ditemukan!`);
    readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
    return;
  }

  const targetData: TagihanListrik | undefined = daftarTagihan[indexData];
  if (!targetData) {
    console.log('[ERROR] Terjadi kesalahan saat membaca data target.');
    readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
    return;
  }

  console.log('\n--- RINCIAN DATA YANG AKAN DIHAPUS ---');
  console.log(`ID Pelanggan   : ${targetData.id}`);
  console.log(`Nama Pelanggan : ${targetData.namaPelanggan}`);
  console.log(`Golongan Daya  : ${targetData.golonganDaya}`);
  console.log(`Pemakaian      : ${targetData.pemakaianKWh} kWh`);
  console.log(`Total Bayar    : ${formatRupiah(targetData.totalBayar)}`);
  console.log('------------------------------------------------------');

  // Validasi konfirmasi Y/N
  while (true) {
    const konfirmasi: string = readlineSync.question(
      `Apakah Anda yakin ingin menghapus data ${targetData.id}? (Y/N): `
    ).trim().toUpperCase();

    if (konfirmasi === 'Y') {
      daftarTagihan.splice(indexData, 1);
      console.log(`\n[SUKSES] Data tagihan dengan ID "${targetData.id}" berhasil dihapus secara permanen.`);
      break;
    } else if (konfirmasi === 'N') {
      console.log('\n[INFO] Penghapusan data dibatalkan. Data tetap tersimpan.');
      break;
    } else {
      console.log('[ERROR] Input tidak valid! Harap ketik Y (Ya) atau N (Tidak).');
    }
  }

  console.log('======================================================');
  readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
}

function cariTagihan(): void {
  console.log('\n=========================================================================================================');
  console.log('                                  CARI & FILTER DATA TAGIHAN (SEARCH)');
  console.log('=========================================================================================================');
  if (daftarTagihan.length === 0) {
    console.log('[INFO] Belum Ada Data Tagihan yang tersimpan dalam sistem.');
    readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
    return;
  }
  const kataKunci: string = inputTeksValid('Masukkan kata kunci pencarian (Nama Pelanggan atau ID): ').toLowerCase();

  console.log('\nPilih Filter Tambahan:');
  console.log('1. Semua Golongan & Status (Tanpa Filter Tambahan)');
  console.log('2. Filter Berdasarkan Golongan Daya (R1 / R2 / B1)');
  console.log('3. Filter Berdasarkan Status Pembayaran (Tepat Waktu / Terlambat)');
  const pilihanFilter: number = inputAngkaValid('Pilih jenis filter (1-3): ', 1, 3);

  let filterGolongan: number = 0;
  let filterStatus: number = 0;

  if (pilihanFilter === 2) {
    console.log('Pilih Golongan: 1 = R1 (900 VA), 2 = R2 (1300 VA), 3 = B1 (2200 VA)');
    filterGolongan = inputAngkaValid('Masukkan pilihan golongan (1-3): ', 1, 3);
  } else if (pilihanFilter === 3) {
    console.log('Pilih Status: 1 = Tepat Waktu, 2 = Terlambat');
    filterStatus = inputAngkaValid('Masukkan pilihan status (1-2): ', 1, 2);
  }

  // Pencarian dengan array filter() & penerapan nested if 3 tingkat
  const hasilPencarian: TagihanListrik[] = daftarTagihan.filter((item: TagihanListrik) => {
    const cocokKataKunci: boolean =
      item.namaPelanggan.toLowerCase().includes(kataKunci) ||
      item.id.toLowerCase().includes(kataKunci);

    // Tingkat 1: Cek kecocokan kata kunci nama atau ID
    if (cocokKataKunci) {
      // Tingkat 2: Cek jenis filter tambahan yang dipilih
      if (pilihanFilter === 1) {
        return true;
      } else if (pilihanFilter === 2) {
        // Tingkat 3: Cek kecocokan golongan daya spesifik
        if (filterGolongan === 1 && item.golonganDaya.startsWith('R1')) {
          return true;
        } else if (filterGolongan === 2 && item.golonganDaya.startsWith('R2')) {
          return true;
        } else if (filterGolongan === 3 && item.golonganDaya.startsWith('B1')) {
          return true;
        }
      } else if (pilihanFilter === 3) {
        // Tingkat 3: Cek kecocokan status pembayaran
        if (filterStatus === 1 && !item.isTerlambat) {
          return true;
        } else if (filterStatus === 2 && item.isTerlambat) {
          return true;
        }
      }
    }
    return false;
  });

  console.log('\n---------------------------------------------------------------------------------------------------------');
if (hasilPencarian.length === 0) {
  console.log(`[INFO] Data tagihan dengan kata kunci "${kataKunci}" dan filter tersebut tidak ditemukan (0 hasil).`);
} else {
  console.log(`Ditemukan ${hasilPencarian.length} data tagihan yang sesuai:\n`);
  console.log('ID       | Nama Pelanggan       | Golongan       | Pemakaian | Status           | Total Bayar');
  console.log('---------------------------------------------------------------------------------------------------------');

  hasilPencarian.forEach((tagihan: TagihanListrik) => {
    const statusTeks: string = tagihan.isTerlambat
      ? `Terlambat (${tagihan.hariTerlambat}h)`
      : 'Tepat Waktu';

    const idKolom: string = tagihan.id.padEnd(8);
    const namaKolom: string = tagihan.namaPelanggan.padEnd(20);
    const golonganKolom: string = tagihan.golonganDaya.padEnd(14);
    const kwhKolom: string = `${tagihan.pemakaianKWh} kWh`.padEnd(9);
    const statusKolom: string = statusTeks.padEnd(16);
    const totalKolom: string = formatRupiah(tagihan.totalBayar);

    console.log(`${idKolom} | ${namaKolom} | ${golonganKolom} | ${kwhKolom} | ${statusKolom} | ${totalKolom}`);
  });
  console.log('---------------------------------------------------------------------------------------------------------');
}

  readlineSync.question('\nTekan Enter untuk kembali ke menu utama...');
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