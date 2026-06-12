import { Mail, Phone, MapPin, Linkedin, Calendar, ExternalLink, Award } from 'lucide-react';
import { personalInfo } from '../data';

export default function Header() {
  return (
    <header className="relative w-full overflow-hidden bg-gradient-to-b from-brand-100 via-brand-50 to-transparent py-12 md:py-16">
      {/* Decorative ambient blobs */}
      <div className="absolute -top-16 -left-16 h-64 w-64 rounded-full bg-brand-200/50 blur-3xl" />
      <div className="absolute top-32 -right-16 h-72 w-72 rounded-full bg-plum-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          
          {/* Avatar and Info Block */}
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:text-left">
            {/* Custom Interactive Avatar frame inside soft pink */}
            <div className="relative h-40 w-40 overflow-hidden rounded-3xl border-4 border-white bg-brand-200 shadow-xl transition-all duration-300 hover:scale-105">
              {/* Fallback elegant graphical stylized female avatar and background pattern */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-tr from-brand-300 via-brand-200 to-white text-brand-900">
                {/* Simulated high-quality professional drawing or picture placeholder */}
                <div className="text-4xl font-extrabold font-display tracking-tight text-white/90 drop-shadow-sm">
                  TS
                </div>
                <div className="mt-1 flex items-center justify-center rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider shadow-sm">
                  Pro Active
                </div>
              </div>
              
              {/* Visual gloss overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/10" />
            </div>

            <div className="max-w-xl">
              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <span className="rounded-full bg-brand-200 px-3 py-1 text-xs font-semibold text-brand-900 tracking-wide">
                  E-Commerce Specialist
                </span>
                <span className="rounded-full bg-plum-100 px-3 py-1 text-xs font-semibold text-plum-700 tracking-wide">
                  Office Administrator
                </span>
              </div>

              <h1 id="title-name" className="mt-3 font-display text-4xl font-light tracking-tight text-brand-900 sm:text-5xl">
                {personalInfo.name.split(' ')[0]} <span className="italic font-serif text-brand-500">{personalInfo.name.split(' ').slice(1).join(' ')}</span>
              </h1>
              
              <p className="mt-2 text-lg font-light text-brand-700">
                {personalInfo.title}
              </p>
              
              <p className="mt-4 text-sm leading-relaxed text-plum-700">
                {personalInfo.tagline}
              </p>

              {/* Quick Contact Badges */}
              <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-plum-600 md:justify-start">
                <div className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 shadow-xs border border-brand-100">
                  <MapPin size={14} className="text-brand-500" />
                  <span>Nganjuk, Jawa Timur</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 shadow-xs border border-brand-100">
                  <Calendar size={14} className="text-brand-500" />
                  <span>3 Februari 2002</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 shadow-xs border border-brand-100">
                  <Award size={14} className="text-brand-500" />
                  <span>IPK 3.53 / 4.0</span>
                </div>
              </div>
            </div>
          </div>

          {/* Socials Connection Panel */}
          <div className="w-full max-w-sm rounded-2xl border border-brand-100 bg-white p-5 shadow-lg shadow-brand-100/40 md:w-80">
            <h3 className="font-display font-bold text-plum-900 text-sm tracking-wide uppercase">
              Hubungi Tiara
            </h3>
            
            <div className="mt-4 space-y-3.5">
              <a 
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 rounded-xl border border-transparent bg-brand-50 px-3 py-2.5 text-sm text-plum-800 transition-all hover:bg-brand-100 hover:text-brand-900"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-500 shadow-xs">
                  <Mail size={16} />
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-[10px] font-semibold text-plum-500 uppercase leading-none">Email Resmi</p>
                  <p className="font-medium truncate mt-0.5">{personalInfo.email}</p>
                </div>
              </a>

              <a 
                href="https://wa.me/6281225507939"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-transparent bg-brand-50 px-3 py-2.5 text-sm text-plum-800 transition-all hover:bg-brand-100 hover:text-brand-900"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-500 shadow-xs">
                  <Phone size={16} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-semibold text-plum-500 uppercase leading-none">Telepon / WhatsApp</p>
                  <p className="font-medium mt-0.5">{personalInfo.phone}</p>
                </div>
              </a>

              <a 
                href="https://linkedin.com/in/tiarasepialita"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-transparent bg-brand-50 px-3 py-2.5 text-sm text-plum-800 transition-all hover:bg-brand-100 hover:text-brand-900"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-500 shadow-xs">
                  <Linkedin size={16} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-semibold text-plum-500 uppercase leading-none">LinkedIn Profil</p>
                  <p className="font-medium mt-0.5 truncate">/in/tiarasepialita</p>
                </div>
              </a>
            </div>

            <a 
              href={personalInfo.portfolioUrl} 
              target="_blank" 
              rel="noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 py-2.5 text-center text-sm font-semibold text-white shadow-md shadow-brand-500/20 transition-all hover:bg-brand-600 hover:shadow-lg"
            >
              <span>Unduh PDF Portofolio</span>
              <ExternalLink size={14} />
            </a>
          </div>

        </div>

        {/* Short Executive Summary Container */}
        <div className="mt-12 rounded-2xl border border-brand-100/50 bg-white/70 p-6 backdrop-blur-md sm:p-8">
          <h2 className="font-display text-xl font-bold text-plum-900">Tentang Saya</h2>
          <p className="mt-3 text-sm leading-relaxed text-plum-700">
            {personalInfo.aboutMe}
          </p>
        </div>
      </div>
    </header>
  );
}
