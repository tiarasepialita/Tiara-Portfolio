import { GraduationCap, Briefcase, Award, Zap, History, Milestone } from 'lucide-react';
import { educationList, experiences } from '../data';

export default function Biography() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12">
        
        {/* Left column - Detailed Biography Timeline */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Education Block */}
          <div>
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-plum-900 border-b border-brand-100 pb-3">
              <GraduationCap className="text-brand-500" />
              Riwayat Pendidikan Resmi
            </h3>
            
            <div className="mt-6 space-y-6">
              {educationList.map((edu) => (
                <div 
                  key={edu.institution}
                  className="group relative pl-6 border-l-2 border-brand-200 transition-all hover:border-brand-500"
                >
                  {/* Decorative timeline node icon */}
                  <div className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-brand-100 border border-brand-400 group-hover:bg-brand-500" />
                  
                  <div className="flex flex-wrap justify-between items-start gap-1">
                    <h4 className="font-display font-extrabold text-base text-plum-900 group-hover:text-brand-700 transition-colors">
                      {edu.institution}
                    </h4>
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[10px] font-bold text-brand-800">
                      {edu.period}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-brand-600 mt-0.5">
                    {edu.degree} &bull; <span className="font-mono">{edu.gpaOrScore}</span>
                  </p>

                  <ul className="mt-3 space-y-1.5 text-xs text-plum-700 list-disc pl-4 leading-relaxed">
                    {edu.notes.map((note, i) => (
                      <li key={i}>{note}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Core Work Experience Timeline */}
          <div className="pt-4">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-plum-900 border-b border-brand-100 pb-3">
              <Milestone className="text-brand-500" />
              Pengalaman Kerja Profesional (Magang)
            </h3>

            <div className="mt-6 space-y-8">
              {experiences.filter(exp => exp.type === 'work' || exp.type === 'teaching').map((exp) => (
                <div 
                  key={exp.role + '-' + exp.company}
                  className="group relative pl-6 border-l-2 border-brand-200 transition-all hover:border-brand-500"
                >
                  <div className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-brand-150 border border-brand-500 group-hover:bg-brand-500" />
                  
                  <div className="flex flex-wrap justify-between items-start gap-1">
                    <div>
                      <h4 className="font-display font-extrabold text-base text-plum-900">
                        {exp.role} 
                      </h4>
                      <p className="text-xs font-bold text-brand-700 mt-0.5">
                        {exp.company} &bull; <span className="font-normal font-sans italic">{exp.location}</span>
                      </p>
                    </div>
                    <span className="rounded-full bg-[#FFF0F3] px-2.5 py-0.5 text-[10px] font-bold text-brand-700 border border-brand-100 uppercase">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-2 text-xs text-plum-700 list-disc pl-4 leading-relaxed">
                    {exp.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right column - Organizational & Soft Skills details */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Organization Experience Content */}
          <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-md shadow-brand-100/30">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-plum-900 mb-4">
              <History className="text-brand-500" size={18} />
              Aktivitas Kepemimpinan & Organisasi
            </h3>

            <div className="space-y-5">
              {experiences.filter(exp => exp.type === 'organization').map((exp) => (
                <div key={exp.company} className="rounded-xl bg-brand-50/50 p-3.5 border border-brand-100/50 hover:bg-brand-50 transition-all">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="text-xs font-black text-plum-900">
                      {exp.role}
                    </h4>
                    <span className="text-[10px] text-plum-500 font-bold whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-[11px] font-bold text-brand-700 leading-none mt-1">
                    {exp.company}
                  </p>

                  <ul className="mt-2.5 space-y-1 text-[11px] text-plum-700 list-none">
                    {exp.highlights.map((hl, i) => (
                      <li key={i} className="flex gap-1.5 items-start">
                        <span className="text-brand-500 text-sm leading-none">&bull;</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Personal Work Values card */}
          <div className="rounded-2xl border border-brand-100 bg-gradient-to-tr from-[#FFF5F6] to-white p-5 shadow-md">
            <h3 className="flex items-center gap-1.5 font-display text-lg font-bold text-plum-900 mb-3.5">
              <Zap className="text-brand-500" size={18} />
              Nilai Tambah & Etos Kerja
            </h3>
            
            <div className="space-y-3.5 text-xs text-plum-700 leading-relaxed">
              <div className="rounded-xl bg-white p-3 border border-brand-100">
                <span className="font-bold text-brand-800 block">Digitalisasi Terstruktur</span>
                Penyimpanan arsip manual memperlambat administrasi. Tiara berfokus mengubah berkas fisik menjadi log sheet interaktif dan searchable.
              </div>
              
              <div className="rounded-xl bg-white p-3 border border-brand-100">
                <span className="font-bold text-brand-800 block">Ketelitian & Akuntansi Presisi</span>
                Pencatatan keuangan buku kas, debit, kredit, hingga laporan laba rugi bulanan dihitung teliti hingga memperoleh hasil 100% klop (debit = kredit).
              </div>
              
              <div className="rounded-xl bg-white p-3 border border-brand-100">
                <span className="font-bold text-brand-800 block">Efisiensi Ritel Sinergis</span>
                Memantau stok barang dagang toko baju terpusat di Excel demi mempercepat proses order dan pengemasan ke gudang pengiriman Shopee.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
