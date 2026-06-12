export interface Project {
  id: string;
  title: string;
  category: string;
  image?: string;
  description: string;
  details: string[];
  techUsed: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location?: string;
  type: string; // 'work' | 'organization' | 'teaching'
  highlights: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  gpaOrScore: string;
  notes: string[];
}

export interface Certification {
  title: string;
  provider: string;
  year: string;
  grade?: string;
}

export interface MailRecord {
  noSurat: string;
  tanggal: string;
  pengirim: string;
  tujuan: string;
  perihal: string;
  keterangan: string;
  tipe: 'masuk' | 'keluar';
}

export interface EmployeePayroll {
  nama: string;
  jabatan: string;
  jamKerja: number;
  upahKerja: number;
  upahLembur: number;
  tunjangan: number;
  totalKotor: number;
  pajak: number;
  upahBersih: number;
}

export interface SalesRecord {
  id: string;
  tanggal: string;
  idProduk: string;
  namaProduk: string;
  kategori: string;
  originalPrice: number;
  hargaSatuan: number;
  jumlah: number;
  diskon: number;
  totalAkhir: number;
  kota: string;
  namaPelanggan: string;
}

export interface LedgerRecord {
  tanggal: string;
  akun: string;
  keterangan: string;
  debit: number;
  kredit: number;
}
