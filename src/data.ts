import { Experience, Education, Certification, MailRecord, EmployeePayroll, SalesRecord } from './types';

export const personalInfo = {
  name: 'Tiara Sepialita',
  title: 'Marketplace Specialist & Office Administrator',
  tagline: 'Fresh Graduate Administrasi Bisnis yang terampil dalam digitalisasi sistem administrasi, analisis data penjualan e-commerce, dan pengelolaan operasional ritel digital.',
  birthInfo: 'Batam, 03 Februari 2002',
  address: 'Gondang, Kab. Nganjuk, Jawa Timur, Indonesia',
  phone: '+62 812-2550-7939',
  email: 'tiarasepialita86@gmail.com',
  linkedIn: 'linkedin.com/in/tiarasepialita',
  portfolioUrl: 'https://bit.ly/tiaraporto',
  aboutMe: 'Saya adalah Fresh Graduate Ilmu Administrasi Bisnis dari Universitas 17 Agustus 1945 Surabaya (IPK 3.53/4.0). Memiliki pengalaman magang di PT. Equityworld Futures sebagai Marketing Intern dan di e-commerce By.narara sebagai E-commerce Intern. Terampil dalam mengoperasikan Microsoft Excel tingkat lanjut untuk pengolahan database, laporan keuangan, pencatatan otomatis (VLOOKUP, Pivot Tables, Macro), manajemen operasional Shopee, promosi video digital, serta komunikasi bisnis profesional. Berkomitmen untuk membawa efisiensi administratif tinggi dan pertumbuhan penjualan di marketplace.',
};

export const experiences: Experience[] = [
  {
    role: 'E-Commerce Intern',
    company: 'By.narara',
    period: 'Mar 2022 - Mar 2023',
    location: 'Surabaya / Remote',
    type: 'work',
    highlights: [
      'Mengelola unggahan produk, stok inventory, pemrosesan pesanan harian, dan komunikasi pelanggan di platform Shopee.',
      'Membuat konten kreatif promosi Shopee Video yang berhasil meningkatkan engagement dan visibilitas produk baru.',
      'Memantau performa penjualan harian dan menyusun laporan tren untuk efisiensi operasional toko.',
      'Berkoordinasi dengan supplier pakaian batik dan daster dalam menjaga ketersediaan ritel produk berkualitas tinggi.'
    ]
  },
  {
    role: 'Marketing Intern',
    company: 'PT. Equityworld Futures',
    period: 'Jan - Mar 2024',
    location: 'Surabaya',
    type: 'work',
    highlights: [
      'Melakukan telemarketing aktif kepada lebih dari 50 calon klien potensial per minggu dan menjadwalkan presentasi bisnis.',
      'Membantu menyusun brosur dan mempresentasikan proposal kemitraan langsung kepada klien baru.',
      'Berkontribusi meningkatkan efektivitas strategi promosi melalui riset kompetitor lokal dan analisis feedback dari prospek.'
    ]
  },
  {
    role: 'Asistensi Mengajar - MBKM Kampus Mengajar',
    company: 'SDN Tumapel Mojokerto (Kemendikbudristek RI)',
    period: 'Agu - Des 2023',
    location: 'Mojokerto',
    type: 'teaching',
    highlights: [
      'Mengajar dasar-dasar literasi dan numerasi bagi siswa, berhasil meningkatkan hasil uji pre-post test siswa sebesar 15% (literasi) & 9% (numerasi).',
      'Membuat media pembelajaran inovatif berbasis teknologi menggunakan tablet dan game edukasi interaktif.',
      'Menyusun laporan kegiatan berkala dan berkoordinasi langsung dengan pimpinan sekolah serta dinas pendidikan setempat.'
    ]
  },
  {
    role: 'Teknisi Magang',
    company: 'GlobalTech Computer',
    period: 'Des 2019 - Mei 2020',
    location: 'Nganjuk',
    type: 'work',
    highlights: [
      'Menangani diagnostik dan perbaikan perangkat keras (komputer, printer, router TP-Link) dengan kepuasan pelanggan di atas 95%.',
      'Melakukan instalasi sistem operasi, program inventaris, serta pemeliharaan jaringan LAN/WLAN secara berkala.',
      'Mencatat dokumen riwayat perbaikan pelanggan serta menyusun laporan servis harian untuk keperluan administrasi toko.'
    ]
  },
  {
    role: 'Anggota Divisi Media dan Informasi',
    company: 'IMABI Wilayah IV (Ikatan Mahasiswa Administrasi Bisnis Indonesia)',
    period: 'Des 2023 - Agu 2024',
    location: 'Surabaya',
    type: 'organization',
    highlights: [
      'Mengelola konten media sosial resmi IMABI Wilayah IV untuk mengomunikasikan program kerja dan kegiatan organisasi antar kampus.',
      'Mendesain materi promosi digital dan infografis perkembangan bisnis masa kini untuk audiens mahasiswa.'
    ]
  },
  {
    role: 'Anggota Divisi Hubungan Masyarakat',
    company: 'UKM Pramuka UNTAG Surabaya',
    period: 'Sep 2021 - Des 2023',
    location: 'Surabaya',
    type: 'organization',
    highlights: [
      'Mengelola komunikasi humas internal maupun eksternal organisasi dalam pelaksanaan kemah bakti dan bazar tahunan.',
      'Menghubungi dan memelihara hubungan kerja sama dengan dewan pramuka luar kota serta sponsor acara.'
    ]
  },
  {
    role: 'Anggota',
    company: 'UKM Menwa (Resimen Mahasiswa) UNTAG Surabaya',
    period: 'Jan 2022 - Sep 2022',
    location: 'Surabaya',
    type: 'organization',
    highlights: [
      'Bertugas aktif sebagai petugas upacara sakral pada peringatan Hari Kemerdekaan RI di lingkup Universitas.',
      'Mendukung pengamanan kampus serta berpartisipasi dalam kepanitiaan wisuda universitas untuk menjaga ketertiban.'
    ]
  }
];

export const educationList: Education[] = [
  {
    institution: 'Universitas 17 Agustus 1945 Surabaya',
    degree: 'S1 Ilmu Administrasi Bisnis',
    period: '2021 - 2025',
    gpaOrScore: 'IPK: 3.53 / 4.00 (Sangat Memuaskan)',
    notes: [
      'Artikel Ilmiah diterima pada Jurnal Akademik Terakreditasi Nasional Sinta 4.',
      'Lolos hibah Program Kemendikbudristek RI Kampus Mengajar Batch 6.',
      'Skripsi: "Pengaruh Green Tourism, Social Proof, dan Destination Image terhadap Keputusan Berkunjung ke Jolotundo Glamping & Edu Park Kabupaten Nganjuk."'
    ]
  },
  {
    institution: 'SMK Negeri 1 Gondang',
    degree: 'Teknik Komputer dan Jaringan',
    period: '2018 - 2021',
    gpaOrScore: 'Nilai Rata-rata: 86.0 / 100',
    notes: [
      'Belajar manajemen infrastruktur jaringan, perakitan komputer, dan sistem administrasi server.',
      'Aktif sebagai anggota Pramuka Inti (2018 - 2021) berfokus pada kedisiplinan dan kepemimpinan.'
    ]
  }
];

export const certifications: Certification[] = [
  {
    title: 'Administration Skill Assessment',
    provider: 'MySkill',
    year: '2025',
    grade: 'Grade: 98/100 (Excellent)'
  },
  {
    title: 'Bootcamp Administrasi Perkantoran',
    provider: 'DSAREA',
    year: '2025',
    grade: 'Lulus dengan Proyek Nyata Sangat Baik'
  },
  {
    title: 'E-Learning Basic Accounting',
    provider: 'MySkill',
    year: '2025 Grade A-Plus'
  },
  {
    title: 'E-Learning Creative Copywriting',
    provider: 'MySkill',
    year: '2025'
  },
  {
    title: 'Pelatihan Juru Tata Usaha Pembukuan (Mengelola Data Excel)',
    provider: 'YP Fitri Albaasitu',
    year: '2021',
    grade: 'Skor Kompetensi: 80'
  },
  {
    title: 'Pelatihan Microsoft Word',
    provider: 'LKP Yoshi Computer',
    year: '2020'
  }
];

export const skillsList = {
  technical: [
    { name: 'Microsoft Excel (Advanced)', level: 95, details: 'VLOOKUP, HLOOKUP, Pivot Tables, Analisis Data Penjualan, Dashboard Grafik' },
    { name: 'E-Commerce Admin (Shopee)', level: 92, details: 'Upload Produk Massal, Dekorasi Toko, Pengaturan Diskon & Flash Sale, Proses Order' },
    { name: 'Microsoft Word (Advanced)', level: 90, details: 'Pembuatan Laporan Profesional, Mail Merge, Format Dokumen Resmi Perusahaan' },
    { name: 'Basic Bookkeeping & Accounting', level: 88, details: 'Jurnal Umum, Buku Besar, Neraca Saldo, Laporan Laba Rugi, Cash Flow' },
    { name: 'Google Workspace', level: 90, details: 'Google Sheets (Kolaboratif), Docs, Drive, Slides, Calendar Scheduling' },
    { name: 'Digital Archiving & Filing', level: 87, details: 'Pengarsipan Surat Masuk/Keluar, Sistem Kode Arsip Digital Otomatis' },
    { name: 'Creative Content Editing', level: 80, details: 'Shopee Video Creation, CapCut, Creative Copywriting untuk meningkatkan Click-Through-Rate' },
  ],
  soft: [
    'Komunikasi Efektif & Negosiasi',
    'Ketelitian & Perhatian pada Detail',
    'Manajemen Waktu & Skala Prioritas',
    'Kerja Sama Tim & Adaptabilitas',
    'Inisiatif Proaktif',
    'Tanggung Jawab Tinggi'
  ]
};

// SIMULATED SYSTEM DATABASE

// 1. Mail Archiving Project Data
export const mockMailRegistry: MailRecord[] = [
  { noSurat: '001-ST/SUP-I/2025', tanggal: '2025-01-03', pengirim: 'PT. Sumber Kain Nusantara', tujuan: 'Internal Toko', perihal: 'Surat Penawaran SPH (Surat Penyiapan Harga)', keterangan: 'Penawaran kain rayon motif baru', tipe: 'masuk' },
  { noSurat: '002-Spm-UMKM/I/2025', tanggal: '2025-01-10', pengirim: 'UMKM Batik Lestari', tujuan: 'Pimpinan', perihal: 'Surat Permohonan (Spm) Kerja sama', keterangan: 'Permohonan kerja sama sisa kain perca', tipe: 'masuk' },
  { noSurat: '003-SU/DST-I/2025', tanggal: '2025-01-25', pengirim: 'Toko Daster Cantika', tujuan: 'Bagian Pemasaran', perihal: 'Surat Undangan (SU) Pertemuan', keterangan: 'Undangan pertemuan rilis produk baru",', tipe: 'masuk' },
  { noSurat: '004-SK/PIMP-II/2025', tanggal: '2025-02-09', pengirim: 'Pimpinan PT Istana Daster', tujuan: 'Seluruh Karyawan', perihal: 'Surat Keputusan (SK) Target Kuartal I', keterangan: 'Penetapan target penjualan triwulan I', tipe: 'keluar' },
  { noSurat: '005-ST/ADM-II/2025', tanggal: '2025-02-18', pengirim: 'Kepala Administrasi', tujuan: 'Bagian Penjualan', perihal: 'Surat Tugas (ST) Dinas Surabaya', keterangan: 'Tugas perjalanan dinas ke Surabaya', tipe: 'keluar' },
  { noSurat: '006-SPb/HRD-III/2025', tanggal: '2025-03-01', pengirim: 'HRD PT Istana Daster', tujuan: 'Seluruh Karyawan', perihal: 'Surat Pemberitahuan (SPb) Cuti Lebaran', keterangan: 'Pemberitahuan cuti bersama Idul Fitri', tipe: 'keluar' },
  { noSurat: '007-SKf/SUP-III/2025', tanggal: '2025-03-12', pengirim: 'PT Sumber Kain Nusantara', tujuan: 'Bagian Keuangan', perihal: 'Surat Konfirmasi (SKf) Pembayaran', keterangan: 'Konfirmasi penerimaan invoice bahan baku', tipe: 'masuk' },
  { noSurat: '008-Sms-MARK-III/2025', tanggal: '2025-03-25', pengirim: 'PT Mitra Promosi Digital', tujuan: 'Bagian Marketing', perihal: 'Surat Penawaran Jasa Iklan Medsos', keterangan: 'Penawaran jasa promosi produk online', tipe: 'masuk' },
  { noSurat: '009-SU/DIST-IV/2025', tanggal: '2025-04-09', pengirim: 'Toko Batam Fashion', tujuan: 'Bagian Penjualan', perihal: 'Surat Undangan (SU) Distribusi', keterangan: 'Undangan rapat distribusi wilayah Sumatera', tipe: 'masuk' },
  { noSurat: '010-Spm-KMP/IV/2025', tanggal: '2025-04-20', pengirim: 'Koperasi Menjahit Mandiri', tujuan: 'Pimpinan', perihal: 'Surat Permohonan (Spm) Kerja sama', keterangan: 'Permohonan kerja sama produk jahit daster', tipe: 'masuk' },
];

// 2. Employee Payroll Project Data
export const mockPayroll: EmployeePayroll[] = [
  { nama: 'Rina Kusuma', jabatan: 'Manajer HRD', jamKerja: 158, upahKerja: 7900000, upahLembur: 300000, tunjangan: 1200000, totalKotor: 9400000, pajak: 470000, upahBersih: 8930000 },
  { nama: 'Budi Santoso', jabatan: 'Supervisor Produksi', jamKerja: 162, upahKerja: 8100000, upahLembur: 300000, tunjangan: 900000, totalKotor: 9300000, pajak: 465000, upahBersih: 8835000 },
  { nama: 'Dewi Lestari', jabatan: 'Staf Administrasi', jamKerja: 160, upahKerja: 8000000, upahLembur: 150000, tunjangan: 600000, totalKotor: 8750000, pajak: 437500, upahBersih: 8312500 },
  { nama: 'Andi Pratama', jabatan: 'Staf Keuangan', jamKerja: 164, upahKerja: 8200000, upahLembur: 150000, tunjangan: 700000, totalKotor: 9050000, pajak: 452500, upahBersih: 8597500 },
  { nama: 'Fitri Handayani', jabatan: 'Staf Gudang', jamKerja: 159, upahKerja: 7950000, upahLembur: 0, tunjangan: 500000, totalKotor: 8450000, pajak: 422500, upahBersih: 8027500 },
  { nama: 'Joko Setiawan', jabatan: 'Operator Jahit Branch A', jamKerja: 161, upahKerja: 8050000, upahLembur: 150000, tunjangan: 400000, totalKotor: 8600000, pajak: 430000, upahBersih: 8170000 },
  { nama: 'Sari Indah', jabatan: 'Operator Jahit Branch B', jamKerja: 163, upahKerja: 8150000, upahLembur: 240000, tunjangan: 400000, totalKotor: 8790000, pajak: 439500, upahBersih: 8350500 },
  { nama: 'Ricky Ananda', jabatan: 'Operator Jahit Branch C', jamKerja: 157, upahKerja: 7850000, upahLembur: 240000, tunjangan: 400000, totalKotor: 8490000, pajak: 424500, upahBersih: 8065500 },
  { nama: 'Tia Marlina', jabatan: 'Operator Ritel Online', jamKerja: 165, upahKerja: 8250000, upahLembur: 300000, tunjangan: 400000, totalKotor: 8950000, pajak: 447500, upahBersih: 8502500 },
  { nama: 'Dian Saputra', jabatan: 'Operator Packing', jamKerja: 160, upahKerja: 8000000, upahLembur: 0, tunjangan: 400000, totalKotor: 8400000, pajak: 420000, upahBersih: 7980000 },
];

// 3. E-commerce / Retail Sales Record
export const mockSalesData: SalesRecord[] = [
  { id: 'INV-1001', tanggal: '2025-09-01', idProduk: 'BT001', namaProduk: 'Baju Tidur Pastel Rose', kategori: 'Baju Tidur', originalPrice: 74000, hargaSatuan: 74000, jumlah: 3, diskon: 0.05, totalAkhir: 210900, kota: 'Bandung', namaPelanggan: 'Rina' },
  { id: 'INV-1006', tanggal: '2025-09-02', idProduk: 'BT001', namaProduk: 'Baju Tidur Pastel Rose', kategori: 'Baju Tidur', originalPrice: 74000, hargaSatuan: 74000, jumlah: 3, diskon: 0.10, totalAkhir: 199800, kota: 'Jakarta', namaPelanggan: 'Tiara' },
  { id: 'INV-1045', tanggal: '2025-09-02', idProduk: 'HL006', namaProduk: 'Handuk Lembut Microfiber', kategori: 'Home', originalPrice: 82000, hargaSatuan: 82000, jumlah: 3, diskon: 0.10, totalAkhir: 221400, kota: 'Surabaya', namaPelanggan: 'Budi' },
  { id: 'INV-1023', tanggal: '2025-09-03', idProduk: 'KP003', namaProduk: 'Kaos Polos Soft Cotton', kategori: 'Fashion', originalPrice: 46000, hargaSatuan: 46000, jumlah: 3, diskon: 0.10, totalAkhir: 124200, kota: 'Yogyakarta', namaPelanggan: 'Rizky' },
  { id: 'INV-1025', tanggal: '2025-09-03', idProduk: 'KP003', namaProduk: 'Kaos Polos Soft Cotton', kategori: 'Fashion', originalPrice: 46000, hargaSatuan: 46000, jumlah: 2, diskon: 0.0, totalAkhir: 92000, kota: 'Yogyakarta', namaPelanggan: 'Sari' },
  { id: 'INV-1050', tanggal: '2025-09-04', idProduk: 'MB001', namaProduk: 'Mukena Bordir Premium', kategori: 'Home', originalPrice: 215000, hargaSatuan: 215000, jumlah: 5, diskon: 0.0, totalAkhir: 1075000, kota: 'Surabaya', namaPelanggan: 'Tiara' },
  { id: 'INV-1009', tanggal: '2025-09-05', idProduk: 'SB007', namaProduk: 'Sarung Bantal Satin Premium', kategori: 'Home', originalPrice: 34000, hargaSatuan: 34000, jumlah: 5, diskon: 0.0, totalAkhir: 170000, kota: 'Surabaya', namaPelanggan: 'Riyan' },
  { id: 'INV-1018', tanggal: '2025-09-07', idProduk: 'SF004', namaProduk: 'Selimut Flanel Tebal', kategori: 'Home', originalPrice: 68000, hargaSatuan: 68000, jumlah: 2, diskon: 0.05, totalAkhir: 129200, kota: 'Jakarta', namaPelanggan: 'Sari' },
  { id: 'INV-1041', tanggal: '2025-09-07', idProduk: 'SK002', namaProduk: 'Sprei Katun Lembut 160x200', kategori: 'Home', originalPrice: 176000, hargaSatuan: 176000, jumlah: 1, diskon: 0.0, totalAkhir: 176000, kota: 'Medan', namaPelanggan: 'Ika' },
  { id: 'INV-1010', tanggal: '2025-09-07', idProduk: 'SK002', namaProduk: 'Sprei Katun Lembut 160x200', kategori: 'Home', originalPrice: 176000, hargaSatuan: 176000, jumlah: 3, diskon: 0.07, totalAkhir: 491040, kota: 'Medan', namaPelanggan: 'Aris' },
  { id: 'INV-1016', tanggal: '2025-09-08', idProduk: 'SK002', namaProduk: 'Sprei Katun Lembut 160x200', kategori: 'Home', originalPrice: 176000, hargaSatuan: 176000, jumlah: 2, diskon: 0.05, totalAkhir: 334400, kota: 'Medan', namaPelanggan: 'Dewi' },
  { id: 'INV-1005', tanggal: '2025-09-09', idProduk: 'SF004', namaProduk: 'Selimut Flanel Tebal', kategori: 'Home', originalPrice: 68000, hargaSatuan: 68000, jumlah: 3, diskon: 0.10, totalAkhir: 183600, kota: 'Surabaya', namaPelanggan: 'Andy' },
  { id: 'INV-1010', tanggal: '2025-09-09', idProduk: 'SB007', namaProduk: 'Sarung Bantal Satin Premium', kategori: 'Home', originalPrice: 34000, hargaSatuan: 34000, jumlah: 10, diskon: 0.10, totalAkhir: 306000, kota: 'Jakarta', namaPelanggan: 'Wawan' },
  { id: 'INV-1043', tanggal: '2025-09-10', idProduk: 'SF004', namaProduk: 'Selimut Flanel Tebal', kategori: 'Home', originalPrice: 68000, hargaSatuan: 68000, jumlah: 8, diskon: 0.05, totalAkhir: 516800, kota: 'Yogyakarta', namaPelanggan: 'Bayu' },
  { id: 'INV-1005', tanggal: '2025-09-20', idProduk: 'MB001', namaProduk: 'Mukena Bordir Premium', kategori: 'Home', originalPrice: 215000, hargaSatuan: 215000, jumlah: 2, diskon: 0.10, totalAkhir: 387000, kota: 'Medan', namaPelanggan: 'Bayu' },
  { id: 'INV-1017', tanggal: '2025-09-25', idProduk: 'SB007', namaProduk: 'Sarung Bantal Satin Premium', kategori: 'Home', originalPrice: 34000, hargaSatuan: 34000, jumlah: 7, diskon: 0.0, totalAkhir: 238000, kota: 'Bandung', namaPelanggan: 'Bayu' }
];

// Let's summarize mock metrics from the PT. Istana Daster Sejahtera project matching her CV (Page 12)
export const salesMetrics = {
  totalSales: 22747200,
  unitsSold: 244,
  salesByProduct: [
    { name: 'Baju Tidur', sales: 2223700 },
    { name: 'Daster Katun', sales: 940500 },
    { name: 'Dompet Kulit', sales: 2062500 },
    { name: 'Handuk Lembut', sales: 1197200 },
    { name: 'Kaos Polos', sales: 1030400 },
    { name: 'Mukena Bordir', sales: 2967000 },
    { name: 'Sarung Bantal', sales: 827900 },
    { name: 'Selimut Flanel', sales: 3393200 },
    { name: 'Sprei Katun', sales: 8104800 },
  ],
  salesByCategory: [
    { category: 'Aksesoris', sales: 2062500 },
    { category: 'Fashion', sales: 7161600 },
    { category: 'Home', sales: 13523100 }
  ],
  salesByCity: [
    { city: 'Bandung', sales: 1356000 },
    { city: 'Jakarta', sales: 3984400 },
    { city: 'Medan', sales: 6840200 },
    { city: 'Surabaya', sales: 8860600 },
    { city: 'Yogyakarta', sales: 1706000 }
  ]
};

// Double entry ledger for basic accounting project (page 8)
export const initialGeneralJournal = [
  { tanggal: '2025-09-01', akun: 'Kas', keterangan: 'Setoran Modal Pemilik', debit: 25000000, kredit: 0 },
  { tanggal: '2025-09-01', akun: 'Modal Pemilik', keterangan: 'Setoran Modal Pemilik', debit: 0, kredit: 25000000 },
  { tanggal: '2025-09-02', akun: 'Peralatan', keterangan: 'Beli Peralatan Toko Tunai', debit: 5000000, kredit: 0 },
  { tanggal: '2025-09-02', akun: 'Kas', keterangan: 'Beli Peralatan Toko Tunai', debit: 0, kredit: 5000000 },
  { tanggal: '2025-09-03', akun: 'Persediaan Barang Dagang', keterangan: 'Beli Persediaan Kredit', debit: 10000000, kredit: 0 },
  { tanggal: '2025-09-03', akun: 'Hutang Usaha', keterangan: 'Beli Persediaan Kredit', debit: 0, kredit: 10000000 },
  { tanggal: '2025-09-05', akun: 'Beban Sewa Toko', keterangan: 'Sewa Tempat Kegiatan', debit: 2000000, kredit: 0 },
  { tanggal: '2025-09-05', akun: 'Kas', keterangan: 'Sewa Tempat Kegiatan', debit: 0, kredit: 2000000 },
  { tanggal: '2025-09-07', akun: 'Beban Listrik & Air', keterangan: 'Bayar Listrik Bulanan', debit: 300000, kredit: 0 },
  { tanggal: '2025-09-07', akun: 'Kas', keterangan: 'Bayar Listrik Bulanan', debit: 0, kredit: 300000 },
  { tanggal: '2025-09-10', akun: 'Beban Gaji', keterangan: 'Gaji Operasional Pertama', debit: 2500000, kredit: 0 },
  { tanggal: '2025-09-10', akun: 'Kas', keterangan: 'Gaji Operasional Pertama', debit: 0, kredit: 2500000 },
  { tanggal: '2025-09-12', akun: 'Perlengkapan', keterangan: 'Kantong Plastik & Label Toko', debit: 400000, kredit: 0 },
  { tanggal: '2025-09-12', akun: 'Kas', keterangan: 'Kantong Plastik & Label Toko', debit: 0, kredit: 400000 },
  { tanggal: '2025-09-15', akun: 'Kas', keterangan: 'Penjualan Retail Tunai', debit: 12000000, kredit: 0 },
  { tanggal: '2025-09-15', akun: 'Pendapatan', keterangan: 'Penjualan Retail Tunai', debit: 0, kredit: 12000000 },
  { tanggal: '2025-09-18', akun: 'Piutang Usaha', keterangan: 'Penjualan Grosir Kredit', debit: 6000000, kredit: 0 },
  { tanggal: '2025-09-18', akun: 'Pendapatan', keterangan: 'Penjualan Grosir Kredit', debit: 0, kredit: 6000000 },
];

export const financialStatements = {
  incomeStatement: {
    pendapatan: 18000000,
    bebanSewa: 2000000,
    bebanListrik: 300000,
    bebanGaji: 2500000,
    bebanPromosi: 500000,
    bebanPersediaanHPP: 6000000,
    totalBeban: 11300000,
    labaBersih: 6700000,
  },
  balanceSheet: {
    assets: [
      { name: 'Kas', amount: 22300000 },
      { name: 'Persediaan Barang Dagang', amount: 4000000 },
      { name: 'Perlengkapan', amount: 4000000 },
      { name: 'Piutang Usaha', amount: 3000000 },
      { name: 'Peralatan Toko', amount: 5000000 },
      { name: 'Total Aktiva', amount: 34700000 }
    ],
    liabilitiesAndEquity: [
      { name: 'Hutang Usaha', amount: 4000000 },
      { name: 'Modal Pemilik', amount: 30700000 },
      { name: 'Total Kewajiban & Modal', amount: 34700000 }
    ]
  }
};
