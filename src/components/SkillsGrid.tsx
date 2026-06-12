import { useState, useMemo } from 'react';
import { Award, Code, Check, ShieldCheck, ChevronRight, Search, Star } from 'lucide-react';
import { skillsList, certifications } from '../data';

export default function SkillsGrid() {
  const [certSearch, setCertSearch] = useState('');
  
  const filteredCerts = useMemo(() => {
    return certifications.filter(cert => {
      const query = certSearch.toLowerCase();
      return cert.title.toLowerCase().includes(query) || 
             cert.provider.toLowerCase().includes(query) ||
             (cert.year && cert.year.toLowerCase().includes(query));
    });
  }, [certSearch]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 bg-gradient-to-r from-transparent via-[#FFF2F4]/40 to-transparent">
      
      <div className="grid gap-10 lg:grid-cols-12">
        
        {/* Left Column: Visual Skills Assessment Sliders */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="rounded-full bg-brand-100 px-3 py-0.5 text-[10px] font-bold text-brand-700 uppercase tracking-widest">
              Kemampuan Teknis
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-plum-900">
              Daftar Keahlian Administrasi & Toko Ritel
            </h3>
            <p className="mt-1 text-xs text-plum-600">
              Pengembangan level kompetensi teruji baik secara magang mupun studi akademis.
            </p>
          </div>

          <div className="space-y-4">
            {skillsList.technical.map((sk) => (
              <div key={sk.name} className="rounded-xl border border-brand-100 bg-white p-4 transition-all hover:shadow-md hover:shadow-brand-100/30">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-bold text-plum-900 flex items-center gap-1.5">
                      <Star size={14} className="text-amber-500 fill-amber-500" />
                      {sk.name}
                    </h4>
                    <p className="text-[11px] text-plum-500 mt-0.5 leading-relaxed">
                      {sk.details}
                    </p>
                  </div>
                  <span className="text-xs font-bold font-mono text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md">
                    {sk.level}%
                  </span>
                </div>

                {/* Progress bar visual */}
                <div className="mt-3.5 h-1.5 w-full rounded-full bg-brand-100/50 overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-brand-350 to-brand-500"
                    style={{ width: `${sk.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive Certifications Search Panel */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="rounded-full bg-plum-150 px-3 py-0.5 text-[10px] font-bold text-plum-700 uppercase tracking-widest">
              Sertifikasi Pendukung
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-plum-900">
              Sertifikat Kompetensi & Lisensi
            </h3>
            <p className="mt-1 text-xs text-plum-600">
              Kelulusan bootcamp intensif dan sertifikasi akademis yang memvalidasi kemampuan Tiara.
            </p>
          </div>

          {/* Search tool for certifications */}
          <div className="relative">
            <Search className="absolute top-2.5 left-3 text-plum-400" size={14} />
            <input
              type="text"
              value={certSearch}
              onChange={(e) => setCertSearch(e.target.value)}
              placeholder="Cari sertifikasi (contoh: MySkill, Excel, Accounting)..."
              className="w-full rounded-xl border border-brand-200 bg-white py-1.5 pl-9 pr-3 text-xs text-plum-900 focus:outline-hidden"
            />
          </div>

          <div className="grid gap-3 max-h-[460px] overflow-y-auto pr-1">
            {filteredCerts.length === 0 ? (
              <div className="p-10 text-center text-plum-400 bg-white/50 rounded-2xl border border-dashed border-plum-200 text-xs italic">
                Sertifikat tidak cocok dengan kata kunci pencarian Anda.
              </div>
            ) : (
              filteredCerts.map((cert, id) => (
                <div 
                  key={id}
                  className="flex gap-3 rounded-xl border border-brand-100 bg-white p-3.5 shadow-xs transition-transform hover:translate-x-1"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-pink-100 text-brand-600">
                    <Award size={20} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-xs font-bold text-plum-900 leading-tight truncate-two-lines" title={cert.title}>
                        {cert.title}
                      </h4>
                      <span className="text-[9px] font-bold text-plum-500 shrink-0 font-mono">
                        {cert.year}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center justify-between text-[11px] text-plum-600">
                      <span>Penyedia: <strong className="text-brand-700">{cert.provider}</strong></span>
                      {cert.grade && (
                        <span className="rounded-sm bg-emerald-50 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700 font-bold border border-emerald-100">
                          {cert.grade}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Core Non Technical Grid list */}
          <div className="rounded-xl border border-plum-100 bg-[#FFFBFD] p-5">
            <h4 className="font-display font-black text-xs text-plum-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <ShieldCheck className="text-emerald-500" size={16} />
              Karakter Utama & Non-Teknis (Soft Skills)
            </h4>
            
            <div className="flex flex-wrap gap-2">
              {skillsList.soft.map((sf) => (
                <span 
                  key={sf}
                  className="inline-flex items-center gap-1 rounded-lg bg-white border border-brand-200 px-2.5 py-1 text-[11px] font-semibold text-plum-800 shadow-2xs"
                >
                  <Check size={12} className="text-brand-500 stroke-[3px]" />
                  <span>{sf}</span>
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
