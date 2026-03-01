'use client'

import { useState } from 'react'

// =============================================
// HALAMAN EKOSISTEM PANGAN - JE-P3
// Dari Ladang ke Pasar Global
// 100% Tailwind CSS Standar (tanpa plugin tambahan)
// =============================================

export default function PagePangan() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  // Data Masalah yang Diselesaikan
  const masalahData = [
    {
      angka: '40%',
      label: 'Hasil Panen Terbuang',
      deskripsi: 'Post-harvest loss tinggi karena cold chain dan penyimpanan tidak memadai di tingkat desa.',
      icon: '🥀',
      warna: 'from-red-500 to-orange-500'
    },
    {
      angka: '5-15',
      label: 'Perantara Rantai Pasok',
      deskripsi: 'Rantai distribusi terlalu panjang memakan hingga 80% margin produsen desa.',
      icon: '🔗',
      warna: 'from-amber-500 to-yellow-500'
    },
    {
      angka: '17 Juta',
      label: 'Petani Tidak Terbankir',
      deskripsi: 'Akses modal dan layanan keuangan formal sangat rendah, transaksi lambat dan mahal.',
      icon: '🏦',
      warna: 'from-blue-500 to-cyan-500'
    },
    {
      angka: '173',
      label: 'Kabupaten Terisolasi',
      deskripsi: 'Kabupaten dengan potensi ekspor Rp2-3 Triliun/tahun belum terkoneksi ke pasar global.',
      icon: '📍',
      warna: 'from-purple-500 to-pink-500'
    }
  ]

  // Data Solusi JE-P3
  const solusiData = [
    {
      phase: 'Phase 1',
      title: 'Marketplace Zonasi Agri',
      desc: 'Petani upload produk, AI matching dengan buyer nasional dan global. Sistem katalog terzonasi per komoditas.',
      status: 'Aktif',
      icon: '🏪'
    },
    {
      phase: 'Phase 2',
      title: 'IoT Monitoring Lahan',
      desc: 'Sensor cuaca, kelembaban tanah, dan prediksi panen berbasis data real-time untuk optimalisasi produksi.',
      status: 'Developing',
      icon: '📡'
    },
    {
      phase: 'Phase 2',
      title: 'Cold Chain Tracking',
      desc: 'Monitoring suhu real-time dari farm ke port untuk menjaga kualitas komoditas sensitif dan klaim mutu.',
      status: 'Developing',
      icon: '❄️'
    },
    {
      phase: 'Phase 2',
      title: 'Agregasi Ekspor Kolektif',
      desc: '100 petani kopi = 1 kontainer ekspor. Volume pooling untuk capai MOQ dan negosiasi harga lebih baik.',
      status: 'Developing',
      icon: '🚢'
    },
    {
      phase: 'Phase 3',
      title: 'Export Ready Certificate',
      desc: 'Sertifikasi AI untuk compliance EUDR, USDA, JAS. Audit trail transparan via blockchain.',
      status: 'Planned',
      icon: '📜'
    },
    {
      phase: 'Phase 3',
      title: 'Carbon Credits',
      desc: 'Monetisasi jejak karbon dari pertanian berkelanjutan. Tokenisasi di pasar karbon internasional.',
      status: 'Planned',
      icon: '🌱'
    }
  ]

  // Data Zona Komoditas
  const zonaKomoditas = [
    {
      zona: 'Zona Agri Hulu',
      jenis: 'Bahan Mentah',
      contoh: 'Kopi, Coklat, Rempah, Vanili, Beras',
      target: 'Ekspor Global',
      icon: '🌾',
      gradient: 'from-green-600 to-emerald-600'
    },
    {
      zona: 'Zona Agri Olahan',
      jenis: 'Nilai Tambah',
      contoh: 'Kopi Roasted, Coklat Bar, Minyak Kelapa',
      target: 'B2B & B2C',
      icon: '🍫',
      gradient: 'from-amber-600 to-orange-600'
    },
    {
      zona: 'Zona Perikanan',
      jenis: 'Laut & Darat',
      contoh: 'Ikan, Udang, Rumput Laut',
      target: 'Jepang, Korea, EU',
      icon: '🐟',
      gradient: 'from-blue-600 to-cyan-600'
    },
    {
      zona: 'Zona Peternakan',
      jenis: 'Hasil Ternak',
      contoh: 'Madu, Telur Organik, Susu Segar',
      target: 'Domestik & ASEAN',
      icon: '🐄',
      gradient: 'from-purple-600 to-pink-600'
    }
  ]

  // Data Cara Bergabung
  const caraBergabung = [
    {
      tier: 'Tier 1 - Petani Digital',
      harga: 'GRATIS',
      benefit: [
        'Kartu Anggota Digital (Blockchain Passport)',
        'Akses JE-P3 Academy Tingkat 1 (20 jam)',
        'Harga pasar real-time untuk komoditas',
        'Basic listing di marketplace',
        'Akses JP3 Pay dasar'
      ],
      cocok: 'Petani/Pekebun individu yang ingin mulai terkoneksi',
      highlight: false
    },
    {
      tier: 'Tier 2 - Founding Member',
      harga: 'Rp 250.000',
      benefit: [
        'Semua benefit Tier 1',
        'Profil di Direktori Pengusaha Nasional',
        'Badge Founding Member eksklusif',
        'Prioritas pelatihan batch awal',
        'Referral system (ajak 10 orang = komisi)',
        'Hak suara di Munas'
      ],
      cocok: 'Pengusaha individu yang ingin naik kelas',
      highlight: false
    },
    {
      tier: 'Tier 3 - Koperasi/BUMDes',
      harga: 'Rp 2.500.000',
      benefit: [
        'Semua benefit Tier 2',
        'Hak upload produk ke Marketplace Zonasi',
        'Akses modul agregasi ekspor',
        'Slot prioritas hub desa',
        'Undangan Koperasi Digital Nasional 2x/tahun',
        'HAK USAHA OPERASIONAL via KNMP',
        'Akses gerai sembako koperasi'
      ],
      cocok: 'Koperasi, BUMDes, Pengusaha siap ekspor',
      highlight: true
    }
  ]

  // Data Alignment KDMP
  const kdmpData = [
    {
      unit: 'Pergudangan/Cold Storage',
      knmp: 'IoT Monitoring + Blockchain Tracking',
      icon: '🏭'
    },
    {
      unit: 'Gerai Sembako',
      knmp: 'KNMP Supply Chain Network',
      icon: '🏪'
    },
    {
      unit: 'Simpan Pinjam',
      knmp: 'JP3 Pay + Blockchain Audit Trail',
      icon: '💰'
    },
    {
      unit: 'Logistik Desa',
      knmp: 'Agen Multi-Ekspedisi + Pos Indonesia',
      icon: '🚚'
    },
    {
      unit: 'Apotek Desa',
      knmp: 'KNMP Distributor Network',
      icon: '💊'
    },
    {
      unit: 'Klinik Kesehatan',
      knmp: 'Pelatihan via JE-P3 Academy',
      icon: '🏥'
    }
  ]

  // Data Statistik Pangan
  const statistikPangan = [
    { angka: '83.763', label: 'Desa Target', suffix: '' },
    { angka: '173', label: 'Kabupaten Potensi Ekspor', suffix: '' },
    { angka: 'Rp 2-3T', label: 'Potensi Ekspor/Tahun', suffix: '' },
    { angka: '17 Juta', label: 'Petani Indonesia', suffix: '' }
  ]

  // Data FAQ
  const faqData = [
    {
      q: 'Siapa yang cocok bergabung di ekosistem pangan JE-P3?',
      a: 'Semua pelaku pangan: petani, pekebun, nelayan, peternak, pengolah, koperasi, BUMDes, dan pedagang. Tier 1 gratis untuk petani individu, Tier 3 untuk yang mau akses penuh marketplace dan hak usaha operasional.'
    },
    {
      q: 'Apa itu Marketplace Zonasi dan bagaimana cara kerjanya?',
      a: 'Marketplace Zonasi adalah platform di mana setiap pengusaha upload produk/komoditasnya, lalu AI mengkategorikan dan mem-matchmaking dengan buyer sesuai zona (Agri, Perikanan, Peternakan, dll). Member T3+ bisa upload produk dengan SKU operasional.'
    },
    {
      q: 'Bagaimana JE-P3 membantu petani yang tidak punya akses keuangan?',
      a: 'Melalui JP3 Pay dan koperasi KNMP, petani bisa akses simpan pinjam dengan bunga maksimal 12%/tahun. Blockchain audit trail memastikan transparansi dan mengurangi risiko fraud.'
    },
    {
      q: 'Apa hubungan JE-P3 dengan KDMP (Koperasi Desa Merah Putih)?',
      a: 'KDMP adalah program pemerintah untuk 80.000 koperasi desa. KNMP (Koperasi Nusantara Merah Putih) sebagai bagian ekosistem JE-P3 menjadi partner supply chain digital, menyediakan teknologi, pelatihan, dan jaringan pasar untuk KDMP.'
    },
    {
      q: 'Kapan saya bisa mulai ekspor melalui JE-P3?',
      a: 'Phase 1 (sekarang): onboarding dan listing. Phase 2: agregasi dan cold chain aktif. Phase 3: sertifikasi ekspor dan buyer matching global. Member yang sudah terdaftar di Tier 3+ akan mendapat prioritas akses ke fitur ekspor.'
    },
    {
      q: 'Apakah ada biaya tersembunyi setelah mendaftar?',
      a: 'Tidak. Tier 1 gratis selamanya. Tier 2 dan 3 adalah pembayaran sekali seumur hidup. Untuk akses unit usaha operasional via KNMP, ada simpanan pokok koperasi (sesuai UU Koperasi) yang bersifat investasi dan bisa ditarik.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 dark:from-emerald-950 dark:via-gray-900 dark:to-amber-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-emerald-400/15 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">Beranda</span>
            <span className="text-gray-400">/</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">Ekosistem</span>
            <span className="text-gray-400">/</span>
            <span className="text-amber-600 dark:text-amber-400 font-semibold">Pangan</span>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-100 to-amber-100 dark:from-emerald-900/50 dark:to-amber-900/50 rounded-full border border-emerald-200 dark:border-emerald-800">
                  <span className="text-2xl">🌾</span>
                  <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">Ekosistem Pangan</span>
                </div>

                {/* Main Title */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-600 bg-clip-text text-transparent">
                    Agrikultur Digital
                  </span>
                  <br />
                  <span className="text-gray-900 dark:text-white">Dari Ladang ke</span>
                  <br />
                  <span className="bg-gradient-to-r from-amber-600 to-emerald-600 bg-clip-text text-transparent">
                    Pasar Global
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-2xl">
                  Menghubungkan petani dan pengusaha pangan Indonesia dengan buyer nasional-internasional melalui{' '}
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">marketplace terzonasi</span>,{' '}
                  <span className="font-semibold text-amber-600 dark:text-amber-400">verifikasi blockchain</span>, dan{' '}
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">cold chain terintegrasi</span>.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://daftar.pppbisnis.com"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-amber-600 hover:from-emerald-700 hover:to-amber-700 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  >
                    <span>Daftar Sekarang</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                  <a
                    href="#cara-bergabung"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-emerald-600 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 font-bold rounded-2xl hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition-all duration-300"
                  >
                    <span>Lihat Tier & Benefit</span>
                  </a>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-3 pt-4">
                  {['Desa-First', 'Blockchain Verified', 'Cold Chain', 'Export Ready'].map((badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Content - Stats Panel */}
              <div>
                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-200 dark:border-emerald-800 shadow-2xl overflow-hidden">
                  {/* Panel Header */}
                  <div className="bg-gradient-to-r from-emerald-600 to-amber-600 p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                        <span className="text-2xl">📊</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">Potensi Ekosistem Pangan</h3>
                        <p className="text-emerald-100 text-sm">Target outcome yang terukur</p>
                      </div>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                      {statistikPangan.map((stat, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700"
                        >
                          <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                            {stat.angka}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Divider */}
                    <div className="my-6 border-t border-gray-200 dark:border-gray-700"></div>

                    {/* Quick Actions */}
                    <div className="space-y-3">
                      <a
                        href="https://daftar.pppbisnis.com"
                        className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-amber-50 dark:from-emerald-900/30 dark:to-amber-900/30 rounded-xl border border-emerald-200 dark:border-emerald-800 hover:shadow-lg transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">👨‍🌾</span>
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">Petani/Pekebun</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Mulai gratis - Tier 1</div>
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                      <a
                        href="https://daftar.pppbisnis.com"
                        className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/30 dark:to-emerald-900/30 rounded-xl border border-amber-200 dark:border-amber-800 hover:shadow-lg transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">🏛️</span>
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">Koperasi/BUMDes</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Upload produk - Tier 3</div>
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Masalah yang Diselesaikan */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 dark:bg-red-900/30 rounded-full border border-red-200 dark:border-red-800 mb-4">
                <span className="text-xl">⚠️</span>
                <span className="text-sm font-semibold text-red-700 dark:text-red-300">Masalah Kritis</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Kenapa Pangan Jadi{' '}
                <span className="bg-gradient-to-r from-red-600 to-amber-600 bg-clip-text text-transparent">
                  Prioritas #1
                </span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Pangan adalah core value chain: menyerap jutaan tenaga kerja desa, sensitif terhadap kualitas, 
                dan paling cepat terasa dampaknya ketika rantai pasok dipendekkan.
              </p>
            </div>

            {/* Problems Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {masalahData.map((masalah, idx) => (
                <div
                  key={idx}
                  className="group relative bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${masalah.warna} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                    {masalah.icon}
                  </div>
                  
                  {/* Number */}
                  <div className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-2">
                    {masalah.angka}
                  </div>
                  
                  {/* Label */}
                  <div className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {masalah.label}
                  </div>
                  
                  {/* Description */}
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {masalah.deskripsi}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solusi JE-P3 */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-emerald-50 dark:from-gray-950 dark:to-emerald-950/30">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full border border-emerald-200 dark:border-emerald-800 mb-4">
                <span className="text-xl">💡</span>
                <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">Solusi End-to-End</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Solusi JE-P3 untuk{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  Ekosistem Pangan
                </span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Dirancang bertahap: mulai dari katalog & buyer matching, naik ke agregasi + cold chain, 
                lalu masuk compliance & monetisasi data.
              </p>
            </div>

            {/* Solutions Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {solusiData.map((solusi, idx) => (
                <div
                  key={idx}
                  className="group relative bg-white dark:bg-gray-900 rounded-3xl border-2 border-emerald-200 dark:border-emerald-800 p-6 hover:shadow-2xl hover:border-emerald-400 dark:hover:border-emerald-600 transition-all duration-500"
                >
                  {/* Phase Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      solusi.status === 'Aktif' 
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                        : solusi.status === 'Developing'
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                    }`}>
                      {solusi.phase}
                    </span>
                    <span className="text-3xl">{solusi.icon}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {solusi.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {solusi.desc}
                  </p>

                  {/* Status Indicator */}
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        solusi.status === 'Aktif' ? 'bg-emerald-500 animate-pulse' 
                        : solusi.status === 'Developing' ? 'bg-amber-500' 
                        : 'bg-gray-400'
                      }`}></span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">{solusi.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Architecture Note */}
            <div className="mt-12 p-6 bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/20 dark:to-emerald-900/20 rounded-2xl border border-amber-200 dark:border-amber-800">
              <div className="flex items-start gap-4">
                <span className="text-3xl">📝</span>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Catatan Arsitektur</h4>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    Halaman ini adalah "front door" narasi & orkestrasi. Eksekusi operasional (transaksi, unit usaha, SOP lapangan) 
                    berjalan di <span className="font-semibold text-emerald-600 dark:text-emerald-400">KNMP (Koperasi Nusantara Merah Putih)</span> 
                    sebagai eksekutor sesuai tata kelola ekosistem JE-P3.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zona Komoditas */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/30 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 dark:bg-amber-900/30 rounded-full border border-amber-200 dark:border-amber-800 mb-4">
                <span className="text-xl">🗺️</span>
                <span className="text-sm font-semibold text-amber-700 dark:text-amber-300">Zonasi Komoditas</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Zona Pangan:{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  Dari Hulu ke Hilir
                </span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Zonasi membantu buyer menemukan produk lebih cepat, dan membantu desa fokus pada komoditas unggulan yang paling bankable.
              </p>
            </div>

            {/* Zones Table */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl border-2 border-emerald-200 dark:border-emerald-800 shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-emerald-600 to-amber-600">
                      <th className="px-6 py-4 text-left text-white font-bold">Zona</th>
                      <th className="px-6 py-4 text-left text-white font-bold">Jenis</th>
                      <th className="px-6 py-4 text-left text-white font-bold">Contoh Komoditas</th>
                      <th className="px-6 py-4 text-left text-white font-bold">Target Pasar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {zonaKomoditas.map((zona, idx) => (
                      <tr 
                        key={idx}
                        className="border-b border-gray-100 dark:border-gray-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${zona.gradient} flex items-center justify-center text-xl`}>
                              {zona.icon}
                            </div>
                            <span className="font-bold text-gray-900 dark:text-white">{zona.zona}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{zona.jenis}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{zona.contoh}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-sm font-medium">
                            {zona.target}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <a
                href="https://daftar.pppbisnis.com"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:border-emerald-500 hover:text-emerald-600 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-all"
              >
                <span>👨‍🌾 Saya Petani/Pekebun</span>
              </a>
              <a
                href="https://daftar.pppbisnis.com"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-amber-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <span>🏛️ Saya Koperasi/BUMDes</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Cara Bergabung */}
      <section id="cara-bergabung" className="py-16 md:py-24 bg-gradient-to-b from-white to-amber-50 dark:from-gray-900 dark:to-amber-950/20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full border border-emerald-200 dark:border-emerald-800 mb-4">
                <span className="text-xl">🚀</span>
                <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">Mulai Bergabung</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Cara{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  Bergabung
                </span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Pilih tier yang sesuai dengan kebutuhan Anda. Semua tier mendapat akses ke ekosistem pangan JE-P3.
              </p>
            </div>

            {/* Pricing Cards */}
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {caraBergabung.map((tier, idx) => (
                <div
                  key={idx}
                  className={`relative bg-white dark:bg-gray-900 rounded-3xl border-2 ${
                    tier.highlight 
                      ? 'border-amber-400 dark:border-amber-600 shadow-2xl scale-105' 
                      : 'border-gray-200 dark:border-gray-800 shadow-xl'
                  } p-6 lg:p-8 transition-all duration-500 hover:-translate-y-2`}
                >
                  {/* Popular Badge */}
                  {tier.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-500 to-emerald-500 text-white font-bold text-sm rounded-full shadow-lg">
                      PALING POPULER
                    </div>
                  )}

                  {/* Tier Name */}
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{tier.tier}</h3>
                    <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                      {tier.harga}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{tier.cocok}</p>
                  </div>

                  {/* Benefits List */}
                  <div className="space-y-3 mb-6">
                    {tier.benefit.map((b, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <svg className={`w-5 h-5 mt-0.5 flex-shrink-0 ${tier.highlight ? 'text-amber-500' : 'text-emerald-500'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{b}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <a
                    href="https://daftar.pppbisnis.com"
                    className={`block w-full text-center py-3 px-6 rounded-xl font-bold transition-all ${
                      tier.highlight
                        ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white hover:from-amber-600 hover:to-emerald-600 shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30'
                    }`}
                  >
                    Daftar Sekarang
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Alignment KDMP */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-amber-50 to-emerald-50 dark:from-amber-950/20 dark:to-emerald-950/20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 dark:bg-red-900/30 rounded-full border border-red-200 dark:border-red-800 mb-4">
                <span className="text-xl">🇮🇩</span>
                <span className="text-sm font-semibold text-red-700 dark:text-red-300">Program Nasional</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Alignment dengan{' '}
                <span className="bg-gradient-to-r from-red-600 to-amber-600 bg-clip-text text-transparent">
                  KDMP Pemerintah
                </span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                <strong>80.000 Koperasi Desa Merah Putih (KDMP)</strong> adalah program pemerintah terbesar dalam sejarah koperasi Indonesia. 
                KNMP menjadi partner supply chain digital untuk memastikan KDMP beroperasi secara efektif.
              </p>
            </div>

            {/* KDMP Stats */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl p-6 text-white text-center shadow-xl">
                <div className="text-4xl font-bold mb-2">Rp 90 T</div>
                <div className="text-red-100">Anggaran Q1 2026</div>
              </div>
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-6 text-white text-center shadow-xl">
                <div className="text-4xl font-bold mb-2">80.000</div>
                <div className="text-amber-100">Target KDMP Nasional</div>
              </div>
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 text-white text-center shadow-xl">
                <div className="text-4xl font-bold mb-2">24.190</div>
                <div className="text-emerald-100">Gerai Aktif (Feb 2026)</div>
              </div>
            </div>

            {/* KDMP Units Grid */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl border-2 border-emerald-200 dark:border-emerald-800 shadow-xl p-6 lg:p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                6 Unit Usaha KDMP + Solusi KNMP
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {kdmpData.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-amber-500 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">{item.unit}</div>
                      <div className="text-sm text-emerald-600 dark:text-emerald-400">{item.knmp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote */}
            <div className="mt-8 p-6 bg-gradient-to-r from-emerald-100 to-amber-100 dark:from-emerald-900/30 dark:to-amber-900/30 rounded-2xl border border-emerald-200 dark:border-emerald-800">
              <div className="flex items-center gap-4">
                <span className="text-4xl">💬</span>
                <div>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white italic">
                    "Koperasi Anda sudah dibangun pemerintah — KNMP membuatnya MENGHASILKAN."
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    KNMP menjadi "Operating System" untuk KDMP: menyediakan teknologi, pelatihan, dan jaringan pasar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full border border-emerald-200 dark:border-emerald-800 mb-4">
                <span className="text-xl">❓</span>
                <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">FAQ</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Pertanyaan yang{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  Sering Diajukan
                </span>
              </h2>
            </div>

            {/* FAQ Accordion */}
            <div className="space-y-4">
              {faqData.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="font-semibold text-gray-900 dark:text-white pr-4">{faq.q}</span>
                    <svg
                      className={`w-6 h-6 text-emerald-600 flex-shrink-0 transition-transform duration-300 ${
                        activeFaq === idx ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      activeFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
                      {faq.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="relative bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-600 rounded-3xl p-8 lg:p-12 shadow-2xl overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
              </div>

              <div className="relative z-10 text-center">
                <span className="text-5xl mb-4 block">🌾</span>
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                  Siap Jadikan Komoditas Desa Anda "Bankable" dan Siap Pasar?
                </h2>
                <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
                  Mulai dari yang paling sederhana: daftar, pilih zona, rapikan listing, 
                  lalu bergerak ke agregasi & buyer matching.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://daftar.pppbisnis.com"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-emerald-700 font-bold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all"
                  >
                    <span>Daftar Sekarang</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                  <a
                    href="#cara-bergabung"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white font-bold rounded-2xl hover:bg-white/10 transition-all"
                  >
                    <span>Lihat Tier & Benefit</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <div className="py-8 bg-gray-900 dark:bg-gray-950">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              <strong>Disclaimer:</strong> JE-P3 adalah Perkumpulan Berbadan Hukum yang bersifat nirlaba. 
              Keanggotaan bukan merupakan instrumen investasi dan tidak menjanjikan keuntungan finansial. 
              Sesuai ADART Pasal 8A ayat 6.
            </p>
            <div className="flex items-center justify-center gap-4 mt-4 text-xs text-gray-600 dark:text-gray-500">
              <span>© 2026 JE-P3</span>
              <span>•</span>
              <a href="https://pppbisnis.com" className="hover:text-emerald-400 transition-colors">pppbisnis.com</a>
              <span>•</span>
              <a href="https://daftar.pppbisnis.com" className="hover:text-emerald-400 transition-colors">daftar.pppbisnis.com</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
