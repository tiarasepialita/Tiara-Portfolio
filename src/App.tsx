import { Heart, Sparkles, Award } from 'lucide-react';
import Header from './components/Header';
import Biography from './components/Biography';
import PortfolioViewer from './components/PortfolioViewer';
import SkillsGrid from './components/SkillsGrid';
import LeadConnect from './components/LeadConnect';

export default function App() {
  return (
    <div className="relative min-h-screen bg-brand-50/30 selection:bg-brand-200 selection:text-brand-900 overflow-x-hidden">
      
      {/* Decorative top soft bar */}
      <div className="w-full bg-[#FFF0F3] py-2.5 border-b border-brand-100/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex justify-between items-center text-[11px] font-semibold text-brand-800">
          <div className="flex items-center gap-1.5">
            <Sparkles size={12} className="text-brand-500 animate-pulse" />
            <span>Portofolio Digital Resmi &bull; Tiara Sepialita</span>
          </div>
          <div className="flex items-center gap-1">
            <Award size={12} className="text-brand-500" />
            <span>Administrasi Bisnis UNTAG &bull; IPK 3.53</span>
          </div>
        </div>
      </div>

      {/* Main Structural Modules */}
      <main className="pb-16">
        {/* Profile Intro */}
        <Header />

        {/* Portfolio Live Workspace (The tabs) */}
        <PortfolioViewer />

        {/* Detailed Biography, Education and Organizations */}
        <Biography />

        {/* Technical/Soft skills and verified certifications search listing */}
        <SkillsGrid />

        {/* Connected contact and lead outreach recruiter mail form */}
        <LeadConnect />
      </main>

      {/* Custom styled soft footer */}
      <footer className="w-full bg-white border-t border-brand-100 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-plum-500">
          <div>
            <p className="font-semibold text-plum-900 font-display">Tiara Sepialita, S.A.B</p>
            <p className="mt-1">© {new Date().getFullYear()} &bull; Batam & Nganjuk, Indonesia. All rights reserved.</p>
          </div>
          
          <div className="flex items-center gap-1.5 bg-[#FFF0F3] px-3.5 py-1.5 rounded-full border border-brand-100/50 text-[11px] font-medium text-brand-800">
            <span>Dibuat dengan</span>
            <Heart size={12} className="text-brand-500 fill-brand-400 animate-pulse" />
            <span>untuk Karir Unggulan di E-Commerce & Admin</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

