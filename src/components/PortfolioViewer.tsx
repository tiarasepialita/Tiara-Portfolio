import { useState, useMemo } from 'react';
import { 
  Building2, 
  Search, 
  HelpCircle, 
  FileSpreadsheet, 
  BookOpen, 
  Coins, 
  ShoppingBag, 
  RefreshCw, 
  CheckCircle, 
  FileText, 
  ArrowRight, 
  TrendingUp, 
  MapPin, 
  Users, 
  Filter 
} from 'lucide-react';
import { 
  mockMailRegistry, 
  mockPayroll, 
  mockSalesData, 
  salesMetrics, 
  initialGeneralJournal, 
  financialStatements 
} from '../data';
import { MailRecord, EmployeePayroll, SalesRecord } from '../types';

export default function PortfolioViewer() {
  const [activeTab, setActiveTab] = useState<'shopee' | 'excel' | 'mail' | 'accounting'>('shopee');

  // Shopee state
  const [shopeeFilterCategory, setShopeeFilterCategory] = useState<string>('Semua');
  const [shopeeFilterCity, setShopeeFilterCity] = useState<string>('Semua');
  const [shopeeSearch, setShopeeSearch] = useState<string>('');

  // Payroll state
  const [baseRate, setBaseRate] = useState<number>(50000); // Base rate per jam
  const [bonusEmployees, setBonusEmployees] = useState<Record<string, boolean>>({});
  const [excelFormulaExplanation, setExcelFormulaExplanation] = useState<string>(
    'Arahkan kursor (hover) ke sel dengan tanda rumus [ƒx] untuk melihat formula Excel yang digunakan Tiara.'
  );

  // Mail state
  const [mailType, setMailType] = useState<'semua' | 'masuk' | 'keluar'>('semua');
  const [mailSearch, setMailSearch] = useState<string>('');
  const [selectedMail, setSelectedMail] = useState<MailRecord | null>(mockMailRegistry[0]);
  const [viewMoU, setViewMoU] = useState<boolean>(false);

  // Accounting state
  const [accountingView, setAccountingView] = useState<'jurnal' | 'bukubesar' | 'neraca' | 'labarugi' | 'aruskas'>('jurnal');
  const [ledgerFilterAccount, setLedgerFilterAccount] = useState<string>('Semua');

  // --- COMPUTE SHOPEE SALES INTERACTIVE ---
  const filteredSales = useMemo(() => {
    return mockSalesData.filter(item => {
      const matchCategory = shopeeFilterCategory === 'Semua' || item.kategori === shopeeFilterCategory;
      const matchCity = shopeeFilterCity === 'Semua' || item.kota === shopeeFilterCity;
      const matchSearch = item.namaPelanggan.toLowerCase().includes(shopeeSearch.toLowerCase()) || 
                          item.namaProduk.toLowerCase().includes(shopeeSearch.toLowerCase()) ||
                          item.id.toLowerCase().includes(shopeeSearch.toLowerCase());
      return matchCategory && matchCity && matchSearch;
    });
  }, [shopeeFilterCategory, shopeeFilterCity, shopeeSearch]);

  const liveSalesTotal = useMemo(() => {
    return filteredSales.reduce((acc, curr) => acc + curr.totalAkhir, 0);
  }, [filteredSales]);

  // Cities and Categories list
  const shopeeCategories = ['Semua', 'Fashion', 'Home', 'Baju Tidur'];
  const shopeeCities = ['Semua', 'Jakarta', 'Surabaya', 'Medan', 'Yogyakarta', 'Bandung'];

  const categoryTotals = useMemo(() => {
    const map: Record<string, number> = {};
    filteredSales.forEach(item => {
      map[item.kategori] = (map[item.kategori] || 0) + item.totalAkhir;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [filteredSales]);

  // --- COMPUTE SIMULATED EXCEL PAYROLL ---
  const calculatedPayroll = useMemo(() => {
    return mockPayroll.map((employee, idx) => {
      // Calculate Upah Kerja based on adjustable Base Rate
      const rawUpahKerja = Math.round(employee.jamKerja * baseRate);
      
      // Calculate Overtime (Overtime hours are hours above 155)
      const overtimeHours = Math.max(0, employee.jamKerja - 155);
      const overtimePayRate = Math.round(baseRate * 1.5);
      const computedOvertimePay = overtimeHours * overtimePayRate;

      // Add custom bonus check
      const hasBonus = bonusEmployees[employee.nama] || false;
      const bonusPay = hasBonus ? 500000 : 0;

      const totalKotor = rawUpahKerja + computedOvertimePay + employee.tunjangan + bonusPay;
      const pajak = Math.round(totalKotor * 0.05);
      const upahBersih = totalKotor - pajak;

      return {
        ...employee,
        upahKerja: rawUpahKerja,
        upahLembur: computedOvertimePay,
        tunjangan: employee.tunjangan + bonusPay,
        totalKotor,
        pajak,
        upahBersih
      };
    });
  }, [baseRate, bonusEmployees]);

  const totalCompanyPayrollCost = useMemo(() => {
    return calculatedPayroll.reduce((sum, item) => sum + item.upahBersih, 0);
  }, [calculatedPayroll]);

  const toggleBonus = (name: string) => {
    setBonusEmployees(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  // --- MAIL REGISTRY FILTERING ---
  const filteredMails = useMemo(() => {
    return mockMailRegistry.filter(mail => {
      const matchType = mailType === 'semua' || mail.tipe === mailType;
      const matchSearch = mail.perihal.toLowerCase().includes(mailSearch.toLowerCase()) || 
                          mail.pengirim.toLowerCase().includes(mailSearch.toLowerCase()) ||
                          mail.noSurat.toLowerCase().includes(mailSearch.toLowerCase()) ||
                          mail.keterangan.toLowerCase().includes(mailSearch.toLowerCase());
      return matchType && matchSearch;
    });
  }, [mailType, mailSearch]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      
      {/* Visual Title Header */}
      <div className="text-center">
        <span className="rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold text-brand-700 tracking-wider uppercase">
          Eksplorasi Proyek
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-plum-900 sm:text-4xl">
          Ruang Kerja Interaktif Tiara
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-plum-600">
          Uji langsung berbagai simulasi sistem manajemen e-commerce, administrasi otomatisasi spreadsheet, pengarsipan surat, dan pembukuan keuangan yang dirancang oleh Tiara.
        </p>
      </div>

      {/* Primary Project Tabs selector with soft pink vibe */}
      <div className="mt-10 flex flex-wrap justify-center gap-2 rounded-2xl bg-plum-100/60 p-2 border border-plum-100">
        
        <button
          onClick={() => { setActiveTab('shopee'); setViewMoU(false); }}
          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            activeTab === 'shopee'
              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20 shadow-md'
              : 'text-plum-700 hover:bg-brand-100 hover:text-brand-900'
          }`}
        >
          <ShoppingBag size={16} />
          <span>Marketplace & Shopee Analytics</span>
        </button>

        <button
          onClick={() => { setActiveTab('excel'); setViewMoU(false); }}
          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            activeTab === 'excel'
              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
              : 'text-plum-700 hover:bg-brand-100 hover:text-brand-900'
          }`}
        >
          <FileSpreadsheet size={16} />
          <span>Sistem Gaji Excel Otomatis</span>
        </button>

        <button
          onClick={() => { setActiveTab('mail'); }}
          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            activeTab === 'mail'
              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
              : 'text-plum-700 hover:bg-brand-100 hover:text-brand-900'
          }`}
        >
          <BookOpen size={16} />
          <span>Pengarsipan & Dokumen Resmi</span>
        </button>

        <button
          onClick={() => { setActiveTab('accounting'); setViewMoU(false); }}
          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            activeTab === 'accounting'
              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
              : 'text-plum-700 hover:bg-brand-100 hover:text-brand-900'
          }`}
        >
          <Coins size={16} />
          <span>Pembukuan Siklus Akuntansi</span>
        </button>
      </div>

      {/* Main Workspace Frame */}
      <div className="mt-6 rounded-3xl border border-brand-100 bg-white p-6 shadow-xl shadow-brand-100/35 overflow-hidden">
        
        {/* ==================== 1. MARKETPLACE & SHOPEE OPERATIONS ==================== */}
        {activeTab === 'shopee' && (
          <div>
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-plum-900">
                  <ShoppingBag className="text-brand-500" />
                  Dasbor Penjualan Shopee (By.narara)
                </h3>
                <p className="mt-1 text-xs text-plum-600">
                  Simulasi pengelolaan administrasi pesanan di platform Shopee. Merangkum data transaksi rill dari portfolio PT. Istana Daster.
                </p>
              </div>
              <div className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 border border-brand-100 self-start md:self-auto">
                Total Omzet Terverifikasi: Rp {salesMetrics.totalSales.toLocaleString('id-ID')}
              </div>
            </div>

            {/* Quick Filter Bar */}
            <div className="grid gap-3 rounded-2xl bg-brand-50/50 p-4 border border-brand-100/50 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-bold text-plum-700 uppercase tracking-wider mb-1.5">Cari Produk/Pelanggan/Invoice</label>
                <div className="relative">
                  <Search className="absolute top-2.5 left-2.5 text-plum-400" size={14} />
                  <input
                    type="text"
                    value={shopeeSearch}
                    onChange={(e) => setShopeeSearch(e.value || e.target.value)}
                    placeholder="Contoh: Baju Tidur, Tiara, INV-..."
                    className="w-full rounded-xl border border-brand-200 bg-white py-1.5 pl-8 pr-3 text-xs text-plum-900 shadow-xs focus:border-brand-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-plum-700 uppercase tracking-wider mb-1.5">Saring Kategori</label>
                <div className="relative">
                  <Filter className="absolute top-2.5 left-2.5 text-brand-400" size={14} />
                  <select
                    value={shopeeFilterCategory}
                    onChange={(e) => setShopeeFilterCategory(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-brand-200 bg-white py-1.5 pl-8 pr-3 text-xs text-plum-900 shadow-xs focus:border-brand-500 focus:outline-hidden"
                  >
                    {shopeeCategories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-plum-700 uppercase tracking-wider mb-1.5">Saring Kota Tujuan</label>
                <div className="relative">
                  <MapPin className="absolute top-2.5 left-2.5 text-brand-400" size={14} />
                  <select
                    value={shopeeFilterCity}
                    onChange={(e) => setShopeeFilterCity(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-brand-200 bg-white py-1.5 pl-8 pr-3 text-xs text-plum-900 shadow-xs focus:border-brand-500 focus:outline-hidden"
                  >
                    {shopeeCities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Simulated Live Analytics Metrics cards */}
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm">
                <p className="text-[10px] font-bold text-plum-500 uppercase tracking-wider">Hasil Saringan Omzet</p>
                <p className="mt-1 font-display text-lg font-extrabold text-brand-800">
                  Rp {liveSalesTotal.toLocaleString('id-ID')}
                </p>
                <p className="text-[9px] text-plum-400 mt-1">Dihitung otomatis dari filter</p>
              </div>

              <div className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm">
                <p className="text-[10px] font-bold text-plum-500 uppercase tracking-wider">Jumlah Pesanan Disaring</p>
                <p className="mt-1 font-display text-lg font-extrabold text-brand-800">
                  {filteredSales.length} Invoice
                </p>
                <p className="text-[9px] text-plum-400 mt-1">Total database: {mockSalesData.length}</p>
              </div>

              <div className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm">
                <p className="text-[10px] font-bold text-plum-500 uppercase tracking-wider">Metode Marketing Utama</p>
                <p className="mt-1 font-display text-sm font-extrabold text-brand-800">
                  Shopee Video Content
                </p>
                <p className="text-[9px] text-plum-400 mt-1">Mendorong pesanan organik</p>
              </div>

              <div className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm col-span-2 md:col-span-1">
                <p className="text-[10px] font-bold text-plum-500 uppercase tracking-wider">Sinergi Integrasi</p>
                <div className="mt-1 flex items-center gap-1">
                  <CheckCircle size={14} className="text-emerald-500" />
                  <span className="text-xs font-bold text-plum-800">Admin-to-Stock Sync</span>
                </div>
                <p className="text-[9px] text-plum-450 mt-1 text-plum-400">Database Pivot Table teratur</p>
              </div>
            </div>

            {/* TWO COLUMN GRAPHICAL VISUAL AND DATA TABLE */}
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              
              {/* Product order list Table */}
              <div className="lg:col-span-8 overflow-x-auto rounded-xl border border-plum-100 bg-white shadow-sm max-h-[380px] overflow-y-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-[#FFF4F6] text-[#673E5B] sticky top-0 font-bold">
                    <tr>
                      <th className="p-2.5 border-b border-plum-100">Invoice ID</th>
                      <th className="p-2.5 border-b border-plum-100">Pelanggan</th>
                      <th className="p-2.5 border-b border-plum-100">Nama Produk</th>
                      <th className="p-2.5 border-b border-plum-100">Kota</th>
                      <th className="p-2.5 border-b border-plum-100 text-right">Jumlah</th>
                      <th className="p-2.5 border-b border-plum-100 text-right">Diskon</th>
                      <th className="p-2.5 border-b border-plum-100 text-right">Total (Rp)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-50">
                    {filteredSales.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-plum-400 italic">
                          Data pesanan tidak ditemukan. Coba bersihkan pencarian atau filter.
                        </td>
                      </tr>
                    ) : (
                      filteredSales.map(item => (
                        <tr key={item.id + '-' + item.namaPelanggan} className="hover:bg-brand-50/50 transition-all text-plum-800">
                          <td className="p-2.5 font-mono font-medium text-brand-600">{item.id}</td>
                          <td className="p-2.5 font-semibold">{item.namaPelanggan}</td>
                          <td className="p-2.5 truncate max-w-[150px]" title={item.namaProduk}>{item.namaProduk}</td>
                          <td className="p-2.5">
                            <span className="rounded-md bg-purple-50 px-1.5 py-0.5 text-[10px] text-purple-700 font-semibold border border-purple-100">
                              {item.kota}
                            </span>
                          </td>
                          <td className="p-2.5 text-right font-medium">{item.jumlah} pcs</td>
                          <td className="p-2.5 text-right font-mono text-red-500 font-semibold">{item.diskon > 0 ? `${(item.diskon*100)}%` : '-'}</td>
                          <td className="p-2.5 text-right font-bold text-plum-900">{item.totalAkhir.toLocaleString('id-ID')}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Reactive Visual Chart using pure Tailwind elements */}
              <div className="lg:col-span-4 rounded-xl border border-plum-100 bg-[#FAF6F8] p-4 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold text-sm text-plum-900 flex items-center gap-1.5">
                    <TrendingUp size={16} className="text-brand-500" />
                    Proporsi Omset Kategori (Live)
                  </h4>
                  <p className="text-[10px] text-plum-500 mt-0.5">Dihitung real-time dari saringan aktif diatas</p>

                  <div className="mt-6 space-y-4">
                    {shopeeCategories.filter(c => c !== 'Semua').map(category => {
                      const totalForCategory = mockSalesData
                        .filter(item => {
                          const matchCategory = item.kategori === category || (category === 'Baju Tidur' && item.kategori === 'Baju Tidur');
                          const matchCity = shopeeFilterCity === 'Semua' || item.kota === shopeeFilterCity;
                          return matchCategory && matchCity;
                        })
                        .reduce((sum, item) => sum + item.totalAkhir, 0);

                      const percentage = Math.min(100, Math.round((totalForCategory / (liveSalesTotal || 1)) * 100));

                      return (
                        <div key={category} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-plum-800">{category}</span>
                            <span className="text-plum-900 font-mono font-bold" title="Lokal sum">
                              Rp {totalForCategory.toLocaleString('id-ID')} ({percentage}%)
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-brand-200/50 overflow-hidden">
                            <div 
                              className="h-full rounded-full bg-gradient-to-r from-brand-300 to-brand-500 transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 rounded-lg bg-white/70 p-3 border border-brand-100 text-[10px] text-plum-700 leading-relaxed">
                  <span className="font-bold text-brand-600 block">Analisis Operasional By.narara:</span>
                  Tiara menganalisis data pesanan Shopee di atas dengan Pivot Tables untuk menemukan bahwa kategori <strong className="text-brand-700">Home (Sprei & Mukena)</strong> memberi kontribusi transaksi tertinggi rill senilai Rp 13,5 Juta.
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== 2. ADVANCED EXCEL PAYROLL SIMULATOR ==================== */}
        {activeTab === 'excel' && (
          <div>
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-plum-900">
                  <FileSpreadsheet className="text-brand-500" />
                  Sistem Kalkulasi Payroll Karyawan PT. Istana Daster
                </h3>
                <p className="mt-1 text-xs text-plum-600">
                  Proyek portfolio demonstrasi otomatisasi format penggajian Excel. Menggunakan rumus penentuan upah bersih, lembur (overtime), dan potongan pajak.
                </p>
              </div>
            </div>

            {/* Simulation controls representing custom input tables */}
            <div className="mb-6 rounded-2xl bg-brand-50 p-4 border border-brand-100 flex flex-col gap-4 sm:flex-row sm:items-center justify-between">
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-plum-700 uppercase tracking-wider mb-1">Set Tarif Dasar Upah per Jam (IDR)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={35000}
                      max={75000}
                      step={5000}
                      value={baseRate}
                      onChange={(e) => setBaseRate(Number(e.target.value))}
                      className="accent-brand-500 h-2 rounded-lg bg-brand-200 cursor-pointer"
                    />
                    <span className="text-xs font-bold text-plum-800 font-mono">
                      Rp {baseRate.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
                
                <div className="h-8 w-[1px] bg-brand-200 hidden sm:block" />

                <div className="text-xs text-plum-600">
                  <strong>Aturan Excel:</strong> Jam Kerja normal adalah up to 155 Jam. Kelebihan dihitung lembur <span className="font-bold text-brand-600">1.5x Lipat</span>. Pajak flat 5%.
                </div>
              </div>

              <div className="rounded-lg bg-pink-100 px-3 py-1.5 text-right self-start sm:self-auto shadow-xs border border-brand-200">
                <span className="block text-[9px] font-semibold text-brand-700 uppercase">Dana Bersih Terbayar (Siklus Excel)</span>
                <span className="text-sm font-black text-brand-900 font-mono">
                  Rp {totalCompanyPayrollCost.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* Interactive EXCEL LOOK-A-LIKE SHEET GRID FRAME COMPONENT */}
            <div className="overflow-x-auto rounded-xl border-2 border-plum-100 bg-white">
              {/* Spreadsheet headers */}
              <div className="bg-[#ECE4E9] border-b border-plum-200 text-[10px] font-mono text-plum-600 uppercase flex items-center">
                <div className="w-10 text-center border-r border-plum-200 py-1 font-bold bg-[#E6DCE2] select-none">#</div>
                <div className="w-1/6 pl-3 font-bold border-r border-plum-200">A (NAMA KARYAWAN)</div>
                <div className="w-1/6 pl-3 font-bold border-r border-plum-200">B (JABATAN)</div>
                <div className="w-12 text-center font-bold border-r border-plum-200">C (JAM)</div>
                <div className="w-1/6 text-right pr-3 font-bold border-r border-plum-200">D (UPAH KERJA)</div>
                <div className="w-1/6 text-right pr-3 font-bold border-r border-plum-200">E (LEMBUR)</div>
                <div className="w-1/12 text-center font-bold border-r border-plum-200" title="Klik checkbox untuk simulasi bonus">F (BONUS)</div>
                <div className="w-1/6 text-right pr-3 font-bold border-r border-plum-200 bg-[#FFF5F6] text-brand-900">G (UPAH NETTO)</div>
              </div>

              {/* Spreadsheet Rows */}
              <div className="divide-y divide-gray-150 font-mono text-xs">
                {calculatedPayroll.map((employee, i) => {
                  const overtimeHours = Math.max(0, employee.jamKerja - 155);

                  return (
                    <div key={employee.nama} className="flex items-center hover:bg-brand-50/45 transition-all text-plum-800">
                      
                      {/* Grid Row Index */}
                      <div className="w-10 text-center border-r border-plum-200 py-2.5 font-bold bg-[#F4ECF1] text-plum-500 select-none">
                        {i + 3}
                      </div>

                      {/* Column A: Name */}
                      <div className="w-1/6 pl-3 font-sans font-bold border-r border-plum-150 truncate">
                        {employee.nama}
                      </div>

                      {/* Column B: Jabatan */}
                      <div className="w-1/6 pl-3 font-sans text-xs text-plum-600 border-r border-plum-150 truncate">
                        {employee.jabatan}
                      </div>

                      {/* Column C: Jam Kerja */}
                      <div 
                        onMouseEnter={() => setExcelFormulaExplanation(`Sel C${i+3}: Diisi manual berdasarkan record jam absensi bulanan. Jam kerja: ${employee.jamKerja}`)}
                        className="w-12 text-center text-xs font-bold border-r border-plum-150 text-indigo-700 cursor-help"
                      >
                        {employee.jamKerja}
                      </div>

                      {/* Column D: Upah Kerja (Formulated!) */}
                      <div 
                        onMouseEnter={() => setExcelFormulaExplanation(`Sel D${i+3}: Formula: ="=MIN(C${i+3}, 155)*${baseRate}". Rumus otomatis menentukan upah jam wajib.`)}
                        className="w-1/6 text-right pr-3 font-semibold border-r border-plum-150 cursor-help text-[#301B29]/80"
                      >
                        <span className="text-[9px] text-brand-400 mr-1 select-none">ƒx</span>
                        {employee.upahKerja.toLocaleString('id-ID')}
                      </div>

                      {/* Column E: Lembur (Formulated!) */}
                      <div 
                        onMouseEnter={() => setExcelFormulaExplanation(`Sel E${i+3}: Formula: ="=IF(C${i+3}>155, (C${i+3}-155)*(${baseRate}*1.5), 0)". Lembur Anda: ${overtimeHours} jam.`)}
                        className={`w-1/6 text-right pr-3 font-semibold border-r border-plum-150 cursor-help ${overtimeHours > 0 ? 'text-amber-700' : 'text-gray-400'}`}
                      >
                        {overtimeHours > 0 && <span className="text-[9px] text-brand-400 mr-1 select-none">ƒx</span>}
                        {employee.upahLembur > 0 ? employee.upahLembur.toLocaleString('id-ID') : 'Rp 0'}
                      </div>

                      {/* Column F: Bonus Toggling */}
                      <div className="w-1/12 flex justify-center border-r border-plum-150 py-1">
                        <input
                          type="checkbox"
                          checked={bonusEmployees[employee.nama] || false}
                          onChange={() => toggleBonus(employee.nama)}
                          title="Klik untuk tambah bonus Rp 500.000 ke tunjangan"
                          className="accent-brand-500 rounded-md cursor-pointer h-4 w-4"
                        />
                      </div>

                      {/* Column G: Net Pay (Formulated!) */}
                      <div 
                        onMouseEnter={() => setExcelFormulaExplanation(`Sel G${i+3}: Formula: ="=(D${i+3} + E${i+3} + Tunjangan) * 0.95". Dihidupkan dengan proteksi flat Pajak PPh 5%.`)}
                        className="w-1/6 text-right pr-3 font-bold text-plum-900 bg-brand-50/50 cursor-help"
                      >
                        <span className="text-[9px] text-brand-500 mr-1 select-none">ƒx</span>
                        {employee.upahBersih.toLocaleString('id-ID')}
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Formula display context bar */}
            <div className="mt-4 rounded-xl bg-purple-50 p-3.5 border border-purple-100 flex items-start gap-2.5">
              <HelpCircle className="text-purple-600 mt-0.5 shrink-0" size={16} />
              <div>
                <p className="text-[10px] font-bold text-purple-700 uppercase tracking-widest leading-none">Excel Formula Bar Inspector</p>
                <p className="text-xs text-purple-900 mt-1.5 font-mono italic">
                  {excelFormulaExplanation}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 3. MAIL ARCHIVING & DOCUMENT VERIFICATION ==================== */}
        {activeTab === 'mail' && (
          <div>
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-plum-900">
                  <BookOpen className="text-brand-500" />
                  Sistem Registrasi & Digitalisasi Dokumen Kantor
                </h3>
                <p className="mt-1 text-xs text-plum-600">
                  Berikut lembar arsip surat resmi masuk dan keluar. Dilengkapi preview MoU (Memorandum of Understanding) kemitraan professional pabrik garmen yang ditulis langsung oleh Tiara.
                </p>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMoU(false)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    !viewMoU 
                      ? 'bg-plum-700 text-white shadow-xs' 
                      : 'bg-plum-100 text-plum-700 hover:bg-plum-200'
                  }`}
                >
                  Daftar Buku Surat
                </button>
                <button
                  onClick={() => setViewMoU(true)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    viewMoU 
                      ? 'bg-brand-500 text-white shadow-xs' 
                      : 'bg-brand-100 text-brand-700 hover:bg-brand-200'
                  }`}
                >
                  Lihat Draf MoU Resmi
                </button>
              </div>
            </div>

            {!viewMoU ? (
              <div className="grid gap-6 md:grid-cols-12">
                {/* Left hand mail log tables */}
                <div className="md:col-span-8 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                    {/* Toggle filter types */}
                    <div className="flex rounded-lg bg-plum-100/70 p-1 border border-plum-100 text-xs">
                      <button 
                        onClick={() => setMailType('semua')}
                        className={`rounded-md px-3 py-1 font-semibold ${mailType === 'semua' ? 'bg-white text-plum-900 shadow-xs' : 'text-plum-600'}`}
                      >
                        Semua
                      </button>
                      <button 
                        onClick={() => setMailType('masuk')}
                        className={`rounded-md px-3 py-1 font-semibold ${mailType === 'masuk' ? 'bg-white text-emerald-700 shadow-xs' : 'text-plum-600'}`}
                      >
                        Surat Masuk
                      </button>
                      <button 
                        onClick={() => setMailType('keluar')}
                        className={`rounded-md px-3 py-1 font-semibold ${mailType === 'keluar' ? 'bg-white text-indigo-700 shadow-xs' : 'text-plum-600'}`}
                      >
                        Surat Keluar
                      </button>
                    </div>

                    <div className="relative w-full sm:w-60">
                      <Search className="absolute top-2.5 left-2.5 text-plum-400" size={12} />
                      <input
                        type="text"
                        value={mailSearch}
                        onChange={(e) => setMailSearch(e.target.value)}
                        placeholder="Cari perihal, nomor..."
                        className="w-full rounded-lg border border-brand-200 bg-white py-1.5 pl-7 pr-3 text-xs text-plum-900 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-plum-150 max-h-[350px] overflow-y-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-[#FAF5F6] text-[#673E5B] sticky top-0 font-bold border-b border-plum-150">
                        <tr>
                          <th className="p-2">No. Surat</th>
                          <th className="p-2">Tanggal</th>
                          <th className="p-2">Pengirim / Penerima</th>
                          <th className="p-2">Tipe</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-50">
                        {filteredMails.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="p-8 text-center text-plum-400 italic">
                              Arsip surat tidak ditemukan.
                            </td>
                          </tr>
                        ) : (
                          filteredMails.map((mail) => (
                            <tr 
                              key={mail.noSurat} 
                              onClick={() => setSelectedMail(mail)}
                              className={`cursor-pointer transition-all ${
                                selectedMail?.noSurat === mail.noSurat 
                                  ? 'bg-brand-100/70 border-l-4 border-brand-500 font-medium' 
                                  : 'hover:bg-brand-50/40'
                              }`}
                            >
                              <td className="p-2.5 font-mono text-brand-600">{mail.noSurat}</td>
                              <td className="p-2.5">{mail.tanggal}</td>
                              <td className="p-2.5 max-w-[170px] truncate">{mail.tipe === 'masuk' ? mail.pengirim : mail.tujuan}</td>
                              <td className="p-2.5">
                                <span className={`rounded-sm px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                                  mail.tipe === 'masuk' 
                                    ? 'bg-emerald-100 text-emerald-800' 
                                    : 'bg-indigo-100 text-indigo-800'
                                }`}>
                                  {mail.tipe}
                                </span>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Right hand selection previews */}
                <div className="md:col-span-4 rounded-xl border border-plum-100 bg-[#FFF9FA] p-4 flex flex-col justify-between">
                  {selectedMail ? (
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <span className={`rounded-sm px-2 py-0.5 text-[9px] font-bold uppercase ${
                          selectedMail.tipe === 'masuk' ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800'
                        }`}>
                          Surat {selectedMail.tipe}
                        </span>
                        <span className="text-[10px] text-plum-500 font-mono font-bold">
                          {selectedMail.tanggal}
                        </span>
                      </div>

                      <h4 className="font-display font-bold text-sm text-plum-900 mt-3 border-b border-brand-100 pb-2">
                        Detail Arsip Dokumen
                      </h4>

                      <div className="mt-4 space-y-3.5 text-xs text-plum-800">
                        <div>
                          <p className="text-[10px] font-bold text-plum-400 uppercase">Nomor Surat</p>
                          <p className="font-mono text-brand-700 font-semibold">{selectedMail.noSurat}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-plum-400 uppercase">
                            {selectedMail.tipe === 'masuk' ? 'Pengirim Pengirim' : 'Tujuan Distribusi'}
                          </p>
                          <p className="font-semibold">{selectedMail.tipe === 'masuk' ? selectedMail.pengirim : selectedMail.tujuan}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-plum-400 uppercase">Subjek / Perihal</p>
                          <p className="font-medium">{selectedMail.perihal}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-plum-400 uppercase">Isi Ringkasan Agenda</p>
                          <p className="text-plum-600 bg-white p-2 rounded-lg border border-brand-100 text-xs italic">
                            &ldquo;{selectedMail.keterangan}&rdquo;
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-plum-400 py-10">
                      <FileText className="mx-auto mb-2 text-plum-300 animate-pulse" size={32} />
                      <p className="text-xs">Silakan pilih salah satu baris surat dari daftar arsip di samping.</p>
                    </div>
                  )}

                  <div className="mt-6 border-t border-brand-100 pt-3">
                    <p className="text-[9px] text-[#A16E92] leading-relaxed">
                      💡 <strong>Aturan Digitalisasi:</strong> Setiap berkas fisik langsung dibuatkan sistem kode folder (contoh: <code>ARM-D1/A1</code>) dan divalidasi ke lembar rekonsiliasi bulanan.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* High fidelity Official MoU Viewer */
              <div className="rounded-xl border border-brand-200 bg-white p-6 md:p-8 font-sans text-plum-900 leading-relaxed max-w-3xl mx-auto shadow-inner max-h-[480px] overflow-y-auto">
                {/* Header letter content */}
                <div className="text-center font-serif text-xs border-b-2 border-black pb-4">
                  <h4 className="text-lg font-bold uppercase tracking-wider">PT. ISTANA DASTER SEJAHTERA</h4>
                  <p className="text-[11px] italic mt-0.5">Produsen Busana Ritel Terkemuka & Pakaian Rumah Santai Premium</p>
                  <p className="text-[10px] mt-1 font-mono">Jl. Lawu No. 25, Balonggebang, Gondang, Nganjuk | Telp (0358) 7654321</p>
                  <p className="text-[10px] text-brand-600 font-mono select-all">admin@istanadaster.co.id | www.istanadaster.co.id</p>
                </div>

                {/* MoU Body */}
                <div className="mt-6 text-xs text-justify">
                  <h5 className="font-bold text-center text-sm font-sans uppercase underline tracking-wide">
                    SURAT PERJANJIAN KERJA SAMA (MoU)
                  </h5>
                  <p className="text-center font-mono mt-0.5">Nomor: 013/SPK/IDS-KP/X/2025</p>

                  <p className="mt-4">
                    Pada hari ini, <strong>Senin, tanggal 13 Oktober 2025</strong>, kami yang bertandatangan di bawah ini:
                  </p>

                  <div className="mt-2 pl-3 space-y-1 bg-brand-50/40 p-2.5 rounded-lg border border-brand-100 font-serif">
                    <div className="flex"><span className="w-20 font-sans">Nama</span><span>: <strong className="text-brand-800">TIARA SEPIALITA, S.A.B</strong></span></div>
                    <div className="flex"><span className="w-20 font-sans">Jabatan</span><span>: Manajer Administrasi Ritel</span></div>
                    <div className="flex"><span className="w-20 font-sans">Perusahaan</span><span>: PT. Istana Daster Sejahtera</span></div>
                    <div className="flex"><span className="w-20 font-sans">Alamat</span><span>: Nganjuk, Jawa Timur</span></div>
                    <p className="text-[10px] italic mt-1 text-plum-600 block">Selanjutnya disebut sebagai <strong>PIHAK PERTAMA</strong>.</p>
                  </div>

                  <div className="mt-3 pl-3 space-y-1 bg-slate-50 p-2.5 rounded-lg border border-slate-200 font-serif">
                    <div className="flex"><span className="w-20 font-sans">Nama</span><span>: Dr. Arif Santoso, S.M, M.M</span></div>
                    <div className="flex"><span className="w-20 font-sans">Jabatan</span><span>: Direktur Operasional</span></div>
                    <div className="flex"><span className="w-20 font-sans">Perusahaan</span><span>: PT. Kain Prima Garmen</span></div>
                    <div className="flex"><span className="w-20 font-sans">Alamat</span><span>: Bandung, Jawa Barat</span></div>
                    <p className="text-[10px] italic mt-1 text-slate-500 block">Selanjutnya disebut sebagai <strong>PIHAK KEDUA</strong>.</p>
                  </div>

                  <p className="mt-4 font-bold text-center border-t border-brand-100 pt-3">RUANG LINGKUP KERJA SAMA <br/> Pasal 1</p>
                  <p className="mt-1">
                    PIHAK PERTAMA sepakat menunjuk PIHAK KEDUA sebagai penyedia bahan kain rayon premium bertekstur lembut untuk pembuatan daster, baju tidur, dan pakaian santai wanita, dengan spesifikasi kualitas yang telah disepakati bersama.
                  </p>

                  <p className="mt-4 font-bold text-center">KEWAJIBAN & PEMBAYARAN <br/> Pasal 2</p>
                  <ol className="list-decimal pl-4.5 space-y-1 mt-1">
                    <li>PIHAK PERTAMA berkewajiban memberikan spesifikasi teknis kain secara berkala serta menjamin pembayaran invoice tepat waktu 7 hari kerja setelah barang diterima di gudang Nganjuk.</li>
                    <li>PIHAK KEDUA berkewajiban menjaga stabilitas kualitas serat rayon, menjamin kelancaran delivery, dan bertanggungjawab penuh atas produk cacat produksi atau susut berlebih.</li>
                  </ol>

                  {/* Signatures simulation */}
                  <div className="mt-8 grid grid-cols-2 text-center border-t border-dashed border-brand-200 pt-6">
                    <div>
                      <p className="font-bold text-brand-800">PIHAK PERTAMA</p>
                      <p className="text-[10.5px] text-plum-500">PT. Istana Daster Sejahtera</p>
                      <div className="my-5 h-10 w-fit mx-auto border-b border-rose-300 border-dotted flex items-center justify-center font-serif text-brand-500 italic rotate-[-1deg] text-[15px] select-none">
                        Tiara Sepialita
                      </div>
                      <p className="font-semibold underline">Tiara Sepialita, S.A.B</p>
                      <p className="text-[10px] text-plum-400">Manajer Administrasi</p>
                    </div>

                    <div>
                      <p className="font-bold">PIHAK KEDUA</p>
                      <p className="text-[10.5px] text-slate-500">PT. Kain Prima Garmen</p>
                      <div className="my-5 h-10 w-fit mx-auto border-b border-slate-300 border-dotted flex items-center justify-center font-serif text-slate-400 italic text-[15px] select-none">
                        ArifS_
                      </div>
                      <p className="font-semibold underline">Dr. Arif Santoso, M.M</p>
                      <p className="text-[10px] text-slate-500">Direktur Operasional</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== 4. BASIC ACCOUNTING BOOKKEEPING ==================== */}
        {activeTab === 'accounting' && (
          <div>
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-plum-900">
                  <Coins className="text-brand-500" />
                  Siklus Pembukuan Keuangan Ritel (PT. Istana Daster)
                </h3>
                <p className="mt-1 text-xs text-plum-600">
                  Demonstrasi kompetensi akuntansi dasar. Menghasilkan neraca lajur dan laporan laporan laba rugi bulanan yang seimbang (balance).
                </p>
              </div>

              {/* Sub-navigation inside accounting */}
              <div className="flex flex-wrap gap-1.5 rounded-lg bg-plum-100/50 p-1">
                {(['jurnal', 'bukubesar', 'neraca', 'labarugi', 'aruskas'] as const).map((view) => (
                  <button
                    key={view}
                    onClick={() => setAccountingView(view)}
                    className={`rounded-md px-2.5 py-1 text-[10.5px] font-bold capitalize transition-all ${
                      accountingView === view 
                        ? 'bg-white text-brand-900 shadow-xs' 
                        : 'text-plum-700 hover:text-brand-800'
                    }`}
                  >
                    {view === 'bukubesar' ? 'Buku Besar' : view === 'labarugi' ? 'Laba Rugi' : view}
                  </button>
                ))}
              </div>
            </div>

            {/* JURNAL UMUM VIEW */}
            {accountingView === 'jurnal' && (
              <div className="space-y-4">
                <div className="rounded-xl border border-plum-100 bg-[#FAF6F8] p-4 text-xs text-plum-700 flex justify-between">
                  <p>
                    💼 <strong>Jurnal Umum:</strong> Pencatatan kronologis dari seluruh transaksi keuangan selama bulan September 2025. Diarsip rapi dengan total seimbang.
                  </p>
                  <p className="font-mono font-bold text-brand-700 font-bold shrink-0">
                    Debit/Kredit Total: Rp 79.700.000 (Seimbang)
                  </p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-plum-150 text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#FFF4F6] text-[#673E5B] border-b border-plum-150 font-bold">
                      <tr>
                        <th className="p-2 w-28">Tanggal</th>
                        <th className="p-2">Nama Akun & Keterangan Transaksi</th>
                        <th className="p-2 text-right w-36">Debit (Rp)</th>
                        <th className="p-2 text-right w-36">Kredit (Rp)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-50 italic font-medium">
                      {initialGeneralJournal.map((row, idx) => (
                        <tr key={idx} className="hover:bg-brand-50/50 transition-all font-mono text-plum-800">
                          <td className="p-2 text-plum-500">{row.tanggal}</td>
                          <td className="p-2 font-sans">
                            <span className={row.kredit > 0 ? "pl-6 text-plum-900 block" : "font-bold block text-brand-900"}>
                              {row.akun}
                            </span>
                            <span className="text-[10px] text-plum-500 pl-1 block font-serif leading-none mt-1">
                              ({row.keterangan})
                            </span>
                          </td>
                          <td className="p-2 text-right font-bold text-emerald-800">
                            {row.debit > 0 ? row.debit.toLocaleString('id-ID') : '-'}
                          </td>
                          <td className="p-2 text-right font-bold text-indigo-800">
                            {row.kredit > 0 ? row.kredit.toLocaleString('id-ID') : '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* BUKU BESAR VIEW */}
            {accountingView === 'bukubesar' && (
              <div>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div className="text-xs text-plum-600">
                    Arahkan filter akun untuk melihat klasifikasi Ledger dari setiap pos biaya.
                  </div>
                  <div>
                    <select
                      value={ledgerFilterAccount}
                      onChange={(e) => setLedgerFilterAccount(e.target.value)}
                      className="rounded-lg border border-brand-200 bg-white px-3 py-1 text-xs text-plum-800 focus:outline-hidden"
                    >
                      <option value="Semua">Semua Akun</option>
                      <option value="Kas">Ledger 101: Kas</option>
                      <option value="Piutang Usaha">Ledger 102: Piutang</option>
                      <option value="Persediaan Barang Dagang">Ledger 103: Persediaan</option>
                      <option value="Peralatan">Ledger 104: Peralatan</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-plum-150 p-4 bg-white shadow-xs">
                    <h4 className="font-display font-black text-sm text-[#4B2B41] pb-2 border-b border-plum-150 flex justify-between">
                      <span>Akun Kas / No. Ref: 101</span>
                      <span className="text-brand-600 font-mono">Saldo: Rp 22.300.000</span>
                    </h4>
                    <p className="text-[10px] text-plum-500 mt-1 italic font-serif">Arus Perputaran Dana Transaksi Utama Kas</p>
                    <div className="mt-3 space-y-2 text-xs font-mono">
                      <div className="flex justify-between border-b border-brand-50 pb-1"><span>01-Sep Setor Modal Awal</span><span className="text-emerald-700 font-bold">+25.000.000</span></div>
                      <div className="flex justify-between border-b border-brand-50 pb-1"><span>02-Sep Beli Peralatan</span><span className="text-red-700 font-bold">-5.000.000</span></div>
                      <div className="flex justify-between border-b border-brand-50 pb-1"><span>05-Sep Sewa Toko Bulanan</span><span className="text-red-700 font-bold">-2.000.000</span></div>
                      <div className="flex justify-between border-b border-brand-50 pb-1"><span>10-Sep Gaji Karyawan</span><span className="text-red-700 font-bold">-2.500.000</span></div>
                      <div className="flex justify-between pb-1"><span>15-Sep Penjualan Tunai</span><span className="text-emerald-700 font-bold">+12.000.000</span></div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-plum-150 p-4 bg-white shadow-xs">
                    <h4 className="font-display font-black text-sm text-[#4B2B41] pb-2 border-b border-plum-150 flex justify-between">
                      <span>Akun Hutang & Piutang / Ref 102 & 201</span>
                      <span className="text-brand-600 font-mono">Net Kewajiban: Rp 1.000.000</span>
                    </h4>
                    <p className="text-[10px] text-plum-500 mt-1 italic font-serif">Pencatatan Kewajiban Kredit Supplier & Tempo</p>
                    <div className="mt-3 space-y-2 text-xs font-mono">
                      <div className="flex justify-between border-b border-brand-50 pb-1"><span>03-Sep Hutang Kain PT. Kain Prima</span><span className="text-red-650 font-semibold font-bold">Rp 10.000.000 (Kredit)</span></div>
                      <div className="flex justify-between border-b border-brand-50 pb-1"><span>18-Sep Piutang Penjualan Grosir</span><span className="text-emerald-700 font-bold">Rp 6.000.000 (Debit)</span></div>
                      <div className="flex justify-between pb-1"><span>Sisa Hutang Dagang Bersih</span><span className="text-plum-900 font-bold">Rp 4.000.000</span></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* NERACA SALDO VIEW */}
            {accountingView === 'neraca' && (
              <div className="space-y-4">
                <div className="rounded-xl border border-pink-100 bg-[#FFFDFE] p-4 text-xs">
                  <span className="font-bold text-brand-600 block">Identifikasi Buku Besar Neraca:</span>
                  Lembar data yang menyatukan total dari semua akun buku besar terpilih untuk memastikan tiada kesalahan entri komputer.
                </div>

                <div className="rounded-xl border border-plum-150 overflow-hidden text-xs">
                  <table className="w-full text-left border-collapse font-mono">
                    <thead className="bg-[#FAF5F6] text-[#673E5B] border-b border-plum-150 font-bold">
                      <tr>
                        <th className="p-2 w-20">Ref Code</th>
                        <th className="p-2">Uraian Nama Akun</th>
                        <th className="p-2 text-right w-36">Debit (Rp)</th>
                        <th className="p-2 text-right w-36">Kredit (Rp)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-50">
                      <tr><td className="p-2">101</td><td className="p-2 font-sans font-medium">Kas di Bank</td><td className="p-2 text-right">22.300.000</td><td className="p-2 text-right">-</td></tr>
                      <tr><td className="p-2">102</td><td className="p-2 font-sans font-medium">Piutang Usaha</td><td className="p-2 text-right">3.000.000</td><td className="p-2 text-right">-</td></tr>
                      <tr><td className="p-2">103</td><td className="p-2 font-sans font-medium">Persediaan Barang Dagang</td><td className="p-2 text-right">4.000.000</td><td className="p-2 text-right">-</td></tr>
                      <tr><td className="p-2">104</td><td className="p-2 font-sans font-medium">Perlengkapan Kantor</td><td className="p-2 text-right">400.000</td><td className="p-2 text-right">-</td></tr>
                      <tr><td className="p-2">105</td><td className="p-2 font-sans font-medium">Peralatan Garmen</td><td className="p-2 text-right">5.000.000</td><td className="p-2 text-right">-</td></tr>
                      <tr><td className="p-2">201</td><td className="p-2 font-sans font-medium">Hutang Usaha Garmen</td><td className="p-2 text-right">-</td><td className="p-2 text-right">4.000.000</td></tr>
                      <tr><td className="p-2">301</td><td className="p-2 font-sans font-medium">Modal Pemilik (Tiara)</td><td className="p-2 text-right">-</td><td className="p-2 text-right">25.000.000</td></tr>
                      <tr><td className="p-2">302</td><td className="p-2 font-sans font-medium">Prive Penarikan Pemilik</td><td className="p-2 text-right">1.000.000</td><td className="p-2 text-right">-</td></tr>
                      <tr><td className="p-2">401</td><td className="p-2 font-sans font-medium">Pendapatan Penjualan</td><td className="p-2 text-right">-</td><td className="p-2 text-right">18.000.000</td></tr>
                      <tr><td className="p-2">501</td><td className="p-2 font-sans font-medium">Beban Biaya Sewa, Gaji & Admin</td><td className="p-2 text-right">11.300.000</td><td className="p-2 text-right">-</td></tr>
                      <tr className="bg-brand-50/55 font-bold border-t-2 border-plum-300">
                        <td colSpan={2} className="p-2 font-sans text-right">HASIL JUMLAH (BALANCE CHECK):</td>
                        <td className="p-2 text-right text-emerald-800">47.000.000</td>
                        <td className="p-2 text-right text-indigo-800">47.000.000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* LABA RUGI INCOME STATEMENT */}
            {accountingView === 'labarugi' && (
              <div className="grid gap-6 md:grid-cols-2">
                
                {/* Laporan Laba Rugi */}
                <div className="rounded-xl border border-plum-150 bg-white p-5">
                  <h4 className="font-display font-extrabold text-sm text-[#4B2B41] border-b pb-2 mb-3 text-center uppercase tracking-wider">
                    Laporan Laba Rugi <br />
                    <span className="text-[10px] font-mono text-plum-500 font-normal">Periode Berakhir September 2025</span>
                  </h4>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between">
                      <span className="font-bold text-plum-850">Pendapatan Toko :</span>
                      <span className="font-mono font-bold">Rp {financialStatements.incomeStatement.pendapatan.toLocaleString('id-ID')}</span>
                    </div>
                    
                    <div className="border-t border-brand-50 pt-2 text-xs italic text-plum-500 font-semibold uppercase text-[10px]">Beban Usaha Operasional</div>
                    
                    <div className="flex justify-between pl-3 text-plum-700">
                      <span>Beban Sewa Toko</span>
                      <span className="font-mono">Rp {financialStatements.incomeStatement.bebanSewa.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between pl-3 text-plum-700">
                      <span>Beban Listrik & Air</span>
                      <span className="font-mono">Rp {financialStatements.incomeStatement.bebanListrik.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between pl-3 text-plum-700">
                      <span>Beban Gaji Karyawan</span>
                      <span className="font-mono">Rp {financialStatements.incomeStatement.bebanGaji.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between pl-3 text-plum-700">
                      <span>Beban Bahan & Persediaan HPP</span>
                      <span className="font-mono">Rp {financialStatements.incomeStatement.bebanPersediaanHPP.toLocaleString('id-ID')}</span>
                    </div>

                    <div className="flex justify-between border-t border-dashed border-plum-200 pt-2 font-bold">
                      <span>TOTAL SELURUH BEBAN :</span>
                      <span className="font-mono">Rp ({financialStatements.incomeStatement.totalBeban.toLocaleString('id-ID')})</span>
                    </div>

                    <div className="flex justify-between border-t-2 border-double border-plum-500 pt-2 font-bold text-emerald-800 text-sm bg-emerald-50/50 p-2 rounded-lg">
                      <span>LABA BERSIH OPERASIONAL :</span>
                      <span className="font-mono">Rp {financialStatements.incomeStatement.labaBersih.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                </div>

                {/* Perubahan Modal */}
                <div className="rounded-xl border border-plum-150 bg-white p-5 flex flex-col justify-between">
                  <div>
                    <h4 className="font-display font-extrabold text-sm text-[#4B2B41] border-b pb-2 mb-3 text-center uppercase tracking-wider">
                      Laporan Perubahan Modal <br />
                      <span className="text-[10px] font-mono text-plum-500 font-normal">Siklus Modal Berjalan</span>
                    </h4>

                    <div className="space-y-3.5 text-xs text-plum-800">
                      <div className="flex justify-between">
                        <span>Modal Awal Khas (01-Sep)</span>
                        <span className="font-mono">Rp 25.000.000</span>
                      </div>
                      <div className="flex justify-between text-emerald-700">
                        <span>Ditambah Laba Bersih Toko</span>
                        <span className="font-mono font-bold">+ Rp 6.700.000</span>
                      </div>
                      <div className="flex justify-between text-red-650">
                        <span>Dikurangi Penarikan Prive Pribadi</span>
                        <span className="font-mono font-bold">- Rp 1.000.000</span>
                      </div>
                      <div className="flex justify-between border-t border-plum-300 pt-2 font-bold text-plum-900">
                        <span>TOTAL MODAL AKHIR :</span>
                        <span className="font-mono text-brand-700">Rp 30.700.000</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-lg bg-emerald-50 p-3 text-[10px] text-emerald-950 border border-emerald-100 flex items-center gap-1.5 leading-relaxed">
                    <CheckCircle className="text-emerald-700 shrink-0" size={14} />
                    <span>Laba Bersih sebesar <strong>Rp 6,7 Juta</strong> menunjukkan pengembalian usaha yang sehat terhadap PT. Istana Daster.</span>
                  </div>
                </div>

              </div>
            )}

            {/* ARUS KAS VIEW */}
            {accountingView === 'aruskas' && (
              <div className="rounded-xl border border-plum-150 bg-white p-5 max-w-2xl mx-auto text-xs">
                <h4 className="font-display font-extrabold text-sm text-[#4B2B41] border-b pb-2 mb-4 text-center uppercase tracking-wider">
                  Laporan Arus Kas (Cash Flow) <br />
                  <span className="text-[10px] font-mono text-plum-500 font-normal">Sikap Likuiditas Keuangan</span>
                </h4>

                <div className="space-y-2.5 font-mono text-plum-800">
                  <div className="font-sans font-bold text-black border-l-2 border-brand-500 pl-1.5 uppercase text-[10px]">1. Arus Kas Dari Operasional</div>
                  <div className="flex justify-between pl-3 text-xs">
                    <span>Kas Masuk dari Penjualan Retail</span>
                    <span className="text-emerald-700 font-bold">12.000.000</span>
                  </div>
                  <div className="flex justify-between pl-3 text-xs">
                    <span>Proses Piutang Penjualan</span>
                    <span className="text-emerald-700 font-bold">3.000.000</span>
                  </div>
                  <div className="flex justify-between pl-3 text-red-600 text-xs">
                    <span>Denda Sewa, Gaji, Listrik Operasional</span>
                    <span className="font-semibold">-5.700.000</span>
                  </div>
                  <div className="flex justify-between font-sans font-bold pl-3 border-t border-brand-100 py-1 bg-brand-50/20 text-brand-900 rounded-sm">
                    <span>Arus Kas Bersih Operasi</span>
                    <span>Rp 9.300.000</span>
                  </div>

                  <div className="font-sans font-bold text-black border-l-2 border-brand-500 pl-1.5 mt-4 uppercase text-[10px]">2. Arus Kas Dari Investasi</div>
                  <div className="flex justify-between pl-3 text-red-650 text-xs">
                    <span>Pembelian Peralatan Mesin Jahit</span>
                    <span className="font-semibold">-5.000.000</span>
                  </div>
                  <div className="flex justify-between font-sans font-bold pl-3 border-t border-brand-100 py-1 bg-brand-50/20 text-brand-900 rounded-sm">
                    <span>Arus Kas Bersih Investasi</span>
                    <span>Rp -5.000.000</span>
                  </div>

                  <div className="font-sans font-bold text-black border-l-2 border-brand-500 pl-1.5 mt-4 uppercase text-[10px]">3. Arus Kas Dari Pendanaan</div>
                  <div className="flex justify-between pl-3 text-xs col-span-2">
                    <span>Setor Modal Pemilik</span>
                    <span className="text-emerald-700 font-bold">25.000.000</span>
                  </div>
                  <div className="flex justify-between pl-3 text-red-650 text-xs text-red-600">
                    <span>Prive Tiara & Cicilan Hutang</span>
                    <span className="font-semibold">-7.000.000</span>
                  </div>
                  <div className="flex justify-between font-sans font-bold pl-3 border-t border-brand-100 py-1 bg-brand-50/20 text-brand-900 rounded-sm">
                    <span>Arus Kas Bersih Pendanaan</span>
                    <span>Rp 18.000.000</span>
                  </div>

                  <div className="flex justify-between border-t-2 border-double border-plum-900 pt-3 text-sm font-sans font-black bg-brand-100/40 p-2.5 rounded-lg text-brand-900">
                    <span>SALDO KAS AKHIR BULAN (BALANCE)</span>
                    <span className="text-right">Rp 22.300.000</span>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
}
