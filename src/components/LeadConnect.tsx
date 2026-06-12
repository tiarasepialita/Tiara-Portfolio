import React, { useState } from 'react';
import { Mail, CheckCircle2, Send, Star, AlertCircle, PhoneCall, HelpCircle } from 'lucide-react';

interface Submission {
  nama: string;
  perusahaan: string;
  email: string;
  posisi: string;
  pesan: string;
}

export default function LeadConnect() {
  const [form, setForm] = useState<Submission>({
    nama: '',
    perusahaan: '',
    email: '',
    posisi: 'Marketplace Operations Admin',
    pesan: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const positions = [
    'Marketplace Operations Admin',
    'E-Commerce Specialist / Lead',
    'Staff Administrasi Perkantoran',
    'Staf Pembukuan Keuangan',
    'Lainnya (Pertanyaan Umum)'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama || !form.email || !form.pesan) {
      setError('Mohon lengkapi kolom Nama, Email, dan Pesan atau Penawaran Anda.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const autofillTemplate = (type: 'shopee' | 'interview' | 'freelance') => {
    if (type === 'shopee') {
      setForm(prev => ({
        ...prev,
        posisi: 'Marketplace Operations Admin',
        pesan: `Halo Tiara, kami tertarik dengan portofolio marketplace Anda di By.narara. Kami sedang mencari staf admin Shopee untuk mengelola unggahan produk batik massal serta optimasi penjualan Shopee Video.`
      }));
    } else if (type === 'interview') {
      setForm(prev => ({
        ...prev,
        posisi: 'Staff Administrasi Perkantoran',
        pesan: `Hi Tiara, setelah meninjau sistem database penggajian Excel dan kompetensi administrasi surat menyurat Anda, kami ingin mengundang Anda untuk sesi wawancara kerja (interview) di perusahaan kami.`
      }));
    } else {
      setForm(prev => ({
        ...prev,
        posisi: 'Staf Pembukuan Keuangan',
        pesan: `Halo Tiara, bisakah Anda berkonsultasi mengenai perapihan buku besar kas dan pembuatan Neraca Laba Rugi bulanan usaha UMKM kami menggunakan Microsoft Excel?`
      }));
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      
      <div className="rounded-3xl border border-brand-100 bg-white p-6 shadow-xl shadow-brand-100/35 overflow-hidden relative">
        <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-brand-100/50 blur-2xl" />

        <div className="text-center max-w-2xl mx-auto">
          <span className="rounded-full bg-brand-100 px-3 py-0.5 text-[10px] font-bold text-brand-700 uppercase tracking-widest">
            Kontak Cepat
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-plum-900">
            Kirim Tawaran Kerjasama / Wawancara
          </h3>
          <p className="mt-1 text-xs text-plum-600">
            Hubungi Tiara langsung melalui formulir terintegrasi di bawah ini. Layanan kirim pesan instan lokal.
          </p>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-2xl bg-emerald-50 border border-emerald-100 p-8 text-center max-w-md mx-auto animate-fade-in">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 size={32} />
            </div>
            
            <h4 className="mt-4 font-display font-bold text-base text-emerald-950">
              Pesan Simulasi Berhasil Terkirim!
            </h4>
            
            <p className="mt-2 text-xs text-emerald-800 leading-relaxed">
              Terima kasih, <strong>{form.nama}</strong> dari <strong>{form.perusahaan || 'Pribadi'}</strong>. Simulasi pesan Anda mengenai posisi <strong>{form.posisi}</strong> telah tersimpan di browser harian ini.
            </p>

            <div className="mt-6 rounded-lg bg-white/70 p-3 italic text-[11px] text-emerald-900 border border-emerald-100">
              &ldquo;{form.pesan}&rdquo;
            </div>

            <button
              onClick={() => {
                setSubmitted(false);
                setForm({ nama: '', perusahaan: '', email: '', posisi: 'Marketplace Operations Admin', pesan: '' });
              }}
              className="mt-6 text-xs font-bold text-brand-700 hover:text-brand-900 underline cursor-pointer"
            >
              Kirim Pesan Baru Lainnya
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            
            {/* Quick Templates Buttons helper */}
            <div className="rounded-xl bg-[#FFF9FA] p-3.5 border border-brand-100/50">
              <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-plum-700 uppercase mb-2">
                <HelpCircle size={14} className="text-brand-500" />
                <span>Pilih Template Pesan Cepat:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => autofillTemplate('shopee')}
                  className="rounded-lg bg-white border border-brand-200 px-2.5 py-1 text-[10.5px] text-plum-800 font-semibold cursor-pointer hover:bg-brand-50 hover:border-brand-300 transition-colors"
                >
                  💼 Admin Shopee (By.narara)
                </button>
                <button
                  type="button"
                  onClick={() => autofillTemplate('interview')}
                  className="rounded-lg bg-white border border-brand-200 px-2.5 py-1 text-[10.5px] text-plum-800 font-semibold cursor-pointer hover:bg-brand-50 hover:border-brand-300 transition-colors"
                >
                  📅 Undangan Interview Kerja
                </button>
                <button
                  type="button"
                  onClick={() => autofillTemplate('freelance')}
                  className="rounded-lg bg-white border border-brand-200 px-2.5 py-1 text-[10.5px] text-plum-800 font-semibold cursor-pointer hover:bg-brand-50 hover:border-brand-300 transition-colors"
                >
                  💰 Perapihan Laporan Excel UMKM
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-plum-800 uppercase mb-1.5">Nama Anda <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  placeholder="Contoh: Ibu Megawati"
                  className="w-full rounded-xl border border-brand-200 bg-white px-3.5 py-2 text-xs text-plum-900 focus:border-brand-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-plum-800 uppercase mb-1.5">Nama Perusahaan / Organisasi</label>
                <input
                  type="text"
                  value={form.perusahaan}
                  onChange={(e) => setForm({ ...form, perusahaan: e.target.value })}
                  placeholder="Contoh: PT. Istana Busana Cantik"
                  className="w-full rounded-xl border border-brand-200 bg-white px-3.5 py-2 text-xs text-plum-900 focus:border-brand-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-plum-800 uppercase mb-1.5">Email Kontak <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Contoh: hrd@istanabusana.co.id"
                  className="w-full rounded-xl border border-brand-200 bg-white px-3.5 py-2 text-xs text-plum-900 focus:border-brand-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-plum-800 uppercase mb-1.5">Posisi Pekerjaan Tawaran</label>
                <select
                  value={form.posisi}
                  onChange={(e) => setForm({ ...form, posisi: e.target.value })}
                  className="w-full rounded-xl border border-brand-200 bg-white px-3 py-2 text-xs text-plum-900 focus:border-brand-500 focus:outline-hidden"
                >
                  {positions.map((pos) => (
                    <option key={pos} value={pos}>{pos}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-plum-800 uppercase mb-1.5">Isi Pesan/Penawaran <span className="text-red-500">*</span></label>
              <textarea
                required
                rows={4}
                value={form.pesan}
                onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                placeholder="Tuliskan detail undangan wawancara atau koordinasi kemitraan..."
                className="w-full rounded-xl border border-brand-200 bg-white px-3.5 py-2 text-xs text-plum-900 focus:border-brand-500 focus:outline-hidden resize-none"
              />
            </div>

            {error && (
              <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 bg-rose-50 p-3 rounded-lg">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-plum-700 py-3 text-sm font-bold text-white transition-all hover:bg-plum-850 cursor-pointer shadow-md shadow-plum-200"
            >
              <Send size={15} />
              <span>Kirim Surat/Undangan Kerja Simulasi</span>
            </button>
          </form>
        )}

        {/* Decorative micro credits footer */}
        <div className="mt-8 border-t border-brand-50 pt-4 text-center text-[10.5px] text-plum-400">
          Formulir dilengkapi proteksi data lokal browser. Tanggapan Anda akan tersimpan dalam data sesi.
        </div>
      </div>
      
    </section>
  );
}
