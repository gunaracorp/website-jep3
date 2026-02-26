// src/app/bakornas/page.tsx
'use client'

import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2,
  Users,
  Globe,
  Award,
  TrendingUp,
  Layers,
  ShieldCheck,
  Landmark,
  BriefcaseBusiness,
  Handshake,
  Megaphone,
  Scale,
  Cpu,
  Database,
  Lock,
  Palette,
  Leaf,
  GraduationCap,
  Gavel,
  FileCheck2,
  Network,
  MapPin,
  ChevronDown,
  Search
} from 'lucide-react'

/* =========================================================
   ✅ KEBIJAKAN DATA
   - Dewan: nama tetap (tidak dihapus)
   - Operasional (Ketua Umum ke bawah): nama dikosongkan
   ========================================================= */

type Leader = {
  title: string
  name: string
  role: string
  icon: any
}

type ExecRole = {
  position: string
  name: string // kosongkan
  responsibility: string
}

type Directorate = {
  cluster: string
  waketumLabel: string
  name: string
  leadTitle: string
  leadName: string // kosongkan
  focus: string
  deliverables: string[]
  interfaces: string[]
  icon: any
  colorKey: ColorKey
}

type TerritoryNode = {
  level: string
  scope: string
  leadTitle: string
  leadName: string // kosongkan
  notes?: string
  icon?: any
}

type ColorKey = 'emerald' | 'amber' | 'blue' | 'purple' | 'cyan' | 'pink' | 'orange' | 'slate'

const COLOR: Record<
  ColorKey,
  {
    border: string
    badgeBg: string
    badgeText: string
    softBg: string
    iconBg: string
    iconText: string
    accentText: string
  }
> = {
  emerald: {
    border: 'border-emerald-200',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-800',
    softBg: 'bg-emerald-50',
    iconBg: 'bg-emerald-100',
    iconText: 'text-emerald-700',
    accentText: 'text-emerald-700'
  },
  amber: {
    border: 'border-amber-200',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-800',
    softBg: 'bg-amber-50',
    iconBg: 'bg-amber-100',
    iconText: 'text-amber-700',
    accentText: 'text-amber-700'
  },
  blue: {
    border: 'border-blue-200',
    badgeBg: 'bg-blue-100',
    badgeText: 'text-blue-800',
    softBg: 'bg-blue-50',
    iconBg: 'bg-blue-100',
    iconText: 'text-blue-700',
    accentText: 'text-blue-700'
  },
  purple: {
    border: 'border-purple-200',
    badgeBg: 'bg-purple-100',
    badgeText: 'text-purple-800',
    softBg: 'bg-purple-50',
    iconBg: 'bg-purple-100',
    iconText: 'text-purple-700',
    accentText: 'text-purple-700'
  },
  cyan: {
    border: 'border-cyan-200',
    badgeBg: 'bg-cyan-100',
    badgeText: 'text-cyan-800',
    softBg: 'bg-cyan-50',
    iconBg: 'bg-cyan-100',
    iconText: 'text-cyan-700',
    accentText: 'text-cyan-700'
  },
  pink: {
    border: 'border-pink-200',
    badgeBg: 'bg-pink-100',
    badgeText: 'text-pink-800',
    softBg: 'bg-pink-50',
    iconBg: 'bg-pink-100',
    iconText: 'text-pink-700',
    accentText: 'text-pink-700'
  },
  orange: {
    border: 'border-orange-200',
    badgeBg: 'bg-orange-100',
    badgeText: 'text-orange-800',
    softBg: 'bg-orange-50',
    iconBg: 'bg-orange-100',
    iconText: 'text-orange-700',
    accentText: 'text-orange-700'
  },
  slate: {
    border: 'border-slate-200',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-800',
    softBg: 'bg-slate-50',
    iconBg: 'bg-slate-100',
    iconText: 'text-slate-700',
    accentText: 'text-slate-700'
  }
}

// ✅ Dewan (NAMA TETAP)
const strategicLeadership: Leader[] = [
  {
    title: 'Dewan Pelindung',
    name: 'Prof. Dr. Elan Masbulan',
    role: 'Pelindung strategis; penjaga arah kebijakan, integritas, dan kesinambungan mandat nasional.',
    icon: Award
  },
  {
    title: 'Dewan Pertimbangan',
    name: 'Dr. H. Sandiaga Salahuddin Uno',
    role: 'Pertimbangan kebijakan; akselerasi jejaring nasional & internasional; penguatan ekosistem kewirausahaan.',
    icon: Award
  },
  {
    title: 'Dewan Pertimbangan',
    name: 'Prof. Dr. Wirono',
    role: 'Penasihat strategis; keahlian ekonomi pembangunan; penguatan desain program hulu–hilir.',
    icon: Award
  },
  {
    title: 'Dewan Pakar',
    name: 'Prof. Dr. Tedy Mantoro',
    role: 'Think-tank ekosistem; keahlian teknologi & digitalisasi; arsitektur transformasi digital organisasi.',
    icon: Award
  }
]

// ✅ Pimpinan Harian (NAMA KOSONG)
const governingBoard: ExecRole[] = [
  {
    position: 'Ketua Umum',
    name: '',
    responsibility:
      'Kepemimpinan tertinggi Bakornas; penetapan kebijakan strategis; representasi nasional & internasional; pengesahan program.'
  },
  {
    position: 'Ketua Harian',
    name: '',
    responsibility:
      'Operasional harian; koordinasi lintas bidang; eksekusi program; pengendalian KPI dan disiplin implementasi.'
  },
  {
    position: 'Sekretaris Jenderal',
    name: '',
    responsibility:
      'Tata kelola organisasi; administrasi; dokumentasi; notulensi; pengendalian arsip; standard operating procedures (SOP).'
  },
  {
    position: 'Wakil Sekretaris Jenderal I (Organisasi & SDM)',
    name: '',
    responsibility:
      'Struktur organisasi; rekrutmen; pengembangan kompetensi; manajemen relawan/anggota; kultur & etika organisasi.'
  },
  {
    position: 'Wakil Sekretaris Jenderal II (Program & PMO)',
    name: '',
    responsibility:
      'Manajemen portofolio program; Project Management Office; roadmap; monitoring-evaluasi; pelaporan kinerja.'
  },
  {
    position: 'Wakil Sekretaris Jenderal III (Digital & Data)',
    name: '',
    responsibility:
      'Digitalisasi administrasi; integrasi data; governance data; standar interoperabilitas; keamanan informasi.'
  },
  {
    position: 'Bendahara Umum',
    name: '',
    responsibility:
      'Keuangan organisasi; treasury; penganggaran; pelaporan; kepatuhan; pengendalian internal.'
  },
  {
    position: 'Wakil Bendahara Umum',
    name: '',
    responsibility:
      'Manajemen kas; administrasi pembiayaan program; rekonsiliasi; dukungan audit; penguatan kontrol biaya.'
  },
  {
    position: 'Kepala Sekretariat Nasional',
    name: '',
    responsibility:
      'Layanan sekretariat; pengelolaan agenda; protokoler; logistik kegiatan; fasilitas; layanan anggota.'
  },
  {
    position: 'Kepala Humas, Media & Komunikasi',
    name: '',
    responsibility:
      'Narasi organisasi; hubungan media; komunikasi krisis; pengelolaan kanal digital; publikasi resmi.'
  },
  {
    position: 'Kepala Legal, Etik & Kepatuhan',
    name: '',
    responsibility:
      'Legal drafting; kepatuhan; kode etik; mitigasi risiko hukum; tata kelola perizinan & kontrak.'
  },
  {
    position: 'Kepala Audit Internal & Manajemen Risiko',
    name: '',
    responsibility:
      'Audit internal; risk register; kontrol; investigasi kepatuhan; rekomendasi perbaikan berkelanjutan.'
  }
]

// ✅ Direktorat / Bidang (NAMA KOSONG; super lengkap; bertaraf internasional)
const directorates: Directorate[] = [
  // CLUSTER 1: STRATEGI, KORPORASI, INVESTASI
  {
    cluster: 'Strategi & Korporasi',
    waketumLabel: 'Wakil Ketua Umum I',
    name: 'Bidang Holding & Kemitraan Strategis',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Arsitektur holding, investasi, kemitraan strategis (BUMN/Swasta/Global), konsolidasi ekosistem, dan model bisnis berkelanjutan.',
    deliverables: [
      'Blueprint struktur holding (unit, mandat, KPI)',
      'Peta kemitraan strategis & MoU framework',
      'Model pembiayaan program (grant, CSR, venture, blended finance)',
      'Kebijakan tata kelola portofolio inisiatif'
    ],
    interfaces: ['Legal & Kepatuhan', 'Keuangan', 'PMO', 'Hubungan Internasional'],
    icon: Landmark,
    colorKey: 'amber'
  },
  {
    cluster: 'Strategi & Korporasi',
    waketumLabel: 'Wakil Ketua Umum I',
    name: 'Bidang Perencanaan Strategis & KPI (Strategy Office)',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Perumusan visi, misi, OKR/KPI, dashboard eksekutif, serta evaluasi kinerja lintas unit berbasis data.',
    deliverables: [
      'Renstra 5 tahunan + RKT tahunan',
      'OKR/KPI Bakornas sampai level teritorial',
      'Dashboard kinerja (eksekutif & publik terpilih)',
      'Siklus rapat kinerja (weekly/monthly/quarterly)'
    ],
    interfaces: ['PMO', 'Data & AI', 'Keuangan', 'Sekretariat Nasional'],
    icon: FileCheck2,
    colorKey: 'slate'
  },

  // CLUSTER 2: SUPPLY CHAIN, LOGISTIK, PANGAN
  {
    cluster: 'Rantai Pasok & Logistik',
    waketumLabel: 'Wakil Ketua Umum II',
    name: 'Bidang Logistik & Distribusi (End-to-End)',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Transportasi, pergudangan, cold chain, traceability, dan standardisasi operasi logistik hulu–hilir.',
    deliverables: [
      'Standar operasi gudang & transport (SOP)',
      'Peta jaringan hub & spoke nasional–regional',
      'Skema traceability & tracking (QR/IoT bila perlu)',
      'Program efisiensi biaya logistik & SLA layanan'
    ],
    interfaces: ['Digitalisasi', 'Pangan', 'Trading', 'Risk & Audit'],
    icon: Network,
    colorKey: 'blue'
  },
  {
    cluster: 'Rantai Pasok & Logistik',
    waketumLabel: 'Wakil Ketua Umum II',
    name: 'Bidang Pangan & Agroindustri (Hulu–Hilir)',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Penguatan ekosistem pangan dan agro: produksi, offtaker, pengolahan, distribusi, hingga pasar global secara berkelanjutan.',
    deliverables: [
      'Peta komoditas prioritas per wilayah',
      'Skema kemitraan petani–offtaker–pabrik',
      'Standar mutu & ketertelusuran',
      'Model pembiayaan petani/kelompok tani'
    ],
    interfaces: ['Logistik', 'Trading', 'ESG', 'Legal & Kepatuhan'],
    icon: Leaf,
    colorKey: 'emerald'
  },

  // CLUSTER 3: JASA, KEANGGOTAAN, PENDAMPINGAN
  {
    cluster: 'Layanan & Keanggotaan',
    waketumLabel: 'Wakil Ketua Umum III',
    name: 'Bidang Jasa, Konsultansi & Pendampingan',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Layanan pendampingan bisnis, perizinan, legal dasar, pembiayaan mikro, dan fasilitasi peningkatan kapasitas anggota.',
    deliverables: [
      'Paket layanan anggota (basic–premium)',
      'Sistem intake & triase kebutuhan anggota',
      'Katalog pendampingan (legal, pajak, izin, operasional)',
      'SLA layanan & kualitas pelayanan'
    ],
    interfaces: ['Keanggotaan', 'Legal', 'PMO', 'Humas'],
    icon: BriefcaseBusiness,
    colorKey: 'purple'
  },
  {
    cluster: 'Layanan & Keanggotaan',
    waketumLabel: 'Wakil Ketua Umum III',
    name: 'Bidang Keanggotaan, Kaderisasi & Komunitas',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Akuisisi anggota, verifikasi, aktivasi komunitas, tata kelola iuran, serta pemberdayaan komunitas pengusaha.',
    deliverables: [
      'Kebijakan keanggotaan & klasifikasi',
      'Sistem onboarding & verifikasi',
      'Program aktivasi komunitas (event/mentoring)',
      'Manajemen database anggota (CRM)'
    ],
    interfaces: ['Digitalisasi', 'Humas', 'Sekretariat', 'Wilayah/Cabang'],
    icon: Users,
    colorKey: 'pink'
  },
  {
    cluster: 'Layanan & Keanggotaan',
    waketumLabel: 'Wakil Ketua Umum III',
    name: 'Bidang Pendidikan, Pelatihan & Sertifikasi',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Program pelatihan berbasis kompetensi; kurikulum; sertifikasi internal/mitra; akselerasi skill kewirausahaan & manajerial.',
    deliverables: [
      'Kurikulum modular (basic–advanced)',
      'Akademi JE-P3 (online/offline)',
      'Skema sertifikasi & assessment',
      'Kemitraan kampus/lembaga pelatihan'
    ],
    interfaces: ['Keanggotaan', 'Humas', 'Digitalisasi', 'Pakar/Dewan'],
    icon: GraduationCap,
    colorKey: 'amber'
  },

  // CLUSTER 4: DIGITALISASI, DATA, KEAMANAN, UI/UX
  {
    cluster: 'Digital & Inovasi',
    waketumLabel: 'Wakil Ketua Umum IV',
    name: 'Bidang Digitalisasi Ekosistem (Platform & Produk)',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Pengembangan platform ekosistem (portal anggota, marketplace B2B, dashboard program), integrasi layanan, dan otomasi proses.',
    deliverables: [
      'Roadmap produk digital 12–24 bulan',
      'Portal anggota (SSO, profil, layanan)',
      'Workflow automation (surat, disposisi, approval)',
      'Integrasi API lintas unit'
    ],
    interfaces: ['Data & AI', 'Cybersecurity', 'PMO', 'Humas'],
    icon: Cpu,
    colorKey: 'cyan'
  },
  {
    cluster: 'Digital & Inovasi',
    waketumLabel: 'Wakil Ketua Umum IV',
    name: 'Bidang Data, Riset & AI (Evidence-Based Policy)',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Pengelolaan data organisasi; riset pasar; analitik; AI untuk rekomendasi program; evaluasi dampak; data governance.',
    deliverables: [
      'Data model & data catalog organisasi',
      'Dashboard analitik (anggota, program, wilayah)',
      'Riset pasar & tren global lintas sektor',
      'Model evaluasi dampak (impact measurement)'
    ],
    interfaces: ['Strategy Office', 'Digitalisasi', 'Keanggotaan', 'Pangan/Logistik/Trading'],
    icon: Database,
    colorKey: 'blue'
  },
  {
    cluster: 'Digital & Inovasi',
    waketumLabel: 'Wakil Ketua Umum IV',
    name: 'Bidang Keamanan Siber & Perlindungan Data',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Keamanan informasi; proteksi data; manajemen akses; incident response; kepatuhan standar keamanan.',
    deliverables: [
      'Kebijakan keamanan informasi & akses',
      'Standar klasifikasi data & retensi',
      'Prosedur respons insiden (IRP)',
      'Audit keamanan berkala'
    ],
    interfaces: ['Digitalisasi', 'Legal & Kepatuhan', 'Audit Internal', 'Data & AI'],
    icon: Lock,
    colorKey: 'slate'
  },
  {
    cluster: 'Digital & Inovasi',
    waketumLabel: 'Wakil Ketua Umum IV',
    name: 'Bidang Desain Produk, UI/UX & Branding Digital',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Standar desain sistem; UI/UX end-to-end; riset pengguna; design ops; konsistensi brand; aksesibilitas.',
    deliverables: [
      'Design System (komponen, token, guideline)',
      'UX research & usability testing',
      'Template UI untuk portal/marketplace/dashboard',
      'Standar aksesibilitas & micro-interactions'
    ],
    interfaces: ['Digitalisasi', 'Humas & Media', 'Keanggotaan', 'Data & AI'],
    icon: Palette,
    colorKey: 'purple'
  },

  // CLUSTER 5: PERDAGANGAN, EKSPOR, DIPLOMASI EKONOMI
  {
    cluster: 'Perdagangan & Globalisasi',
    waketumLabel: 'Wakil Ketua Umum V',
    name: 'Bidang Trading Domestik & Internasional',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Perdagangan B2B/B2C; kurasi produk; negosiasi offtake; standar ekspor; market entry; katalog produk unggulan.',
    deliverables: [
      'Katalog produk unggulan per wilayah',
      'Skema market entry (pilot–scale)',
      'Kerangka kontrak trading & quality assurance',
      'Program pembeli global (global buyer program)'
    ],
    interfaces: ['Hubungan Internasional', 'Pangan', 'Logistik', 'Legal & Kepatuhan'],
    icon: Handshake,
    colorKey: 'orange'
  },
  {
    cluster: 'Perdagangan & Globalisasi',
    waketumLabel: 'Wakil Ketua Umum V',
    name: 'Bidang Hubungan Internasional & Chapter Global',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Pembentukan chapter internasional; kemitraan global; diaspora desk; hubungan bisnis lintas negara; protokol internasional.',
    deliverables: [
      'Framework pembentukan chapter negara',
      'Peta prioritas 195 negara target',
      'Program diaspora & business matchmaking',
      'Pedoman protokol & komunikasi internasional'
    ],
    interfaces: ['Trading', 'Humas', 'Legal', 'Strategy Office'],
    icon: Globe,
    colorKey: 'purple'
  },
  {
    cluster: 'Perdagangan & Globalisasi',
    waketumLabel: 'Wakil Ketua Umum V',
    name: 'Bidang Diplomasi Ekonomi & Kemitraan Pemerintah',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Kolaborasi pemerintah pusat/daerah; fasilitasi kebijakan; sinkronisasi program; positioning organisasi pada agenda ekonomi nasional.',
    deliverables: [
      'Peta stakeholder pemerintah & lembaga',
      'Rencana engagement & agenda kebijakan',
      'MoU/PKS template dengan pemerintah',
      'Forum koordinasi lintas instansi'
    ],
    interfaces: ['Legal', 'Humas', 'Strategy Office', 'Wilayah/Cabang'],
    icon: Landmark,
    colorKey: 'amber'
  },

  // CLUSTER 6: KEPATUHAN, HUKUM, RISIKO, AUDIT
  {
    cluster: 'Tata Kelola & Kepatuhan',
    waketumLabel: 'Wakil Ketua Umum VI',
    name: 'Bidang Legal, Regulasi & Kontrak',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Legal drafting; kontrak; kebijakan internal; mitigasi sengketa; kepatuhan regulasi dan penguatan tata kelola.',
    deliverables: [
      'Template kontrak standar (MoU/PKS/SPA)',
      'Pedoman kepatuhan & conflict of interest',
      'SOP legal review & approval',
      'Manajemen arsip legal & perizinan'
    ],
    interfaces: ['Audit Internal', 'Keuangan', 'Trading', 'Kemitraan'],
    icon: Scale,
    colorKey: 'slate'
  },
  {
    cluster: 'Tata Kelola & Kepatuhan',
    waketumLabel: 'Wakil Ketua Umum VI',
    name: 'Bidang Etik, Disiplin & Perlindungan Organisasi',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Kode etik; mekanisme pengaduan; perlindungan organisasi; tata tertib; pencegahan fraud; keamanan kegiatan.',
    deliverables: [
      'Kode etik & pedoman perilaku',
      'Whistleblowing channel & SOP penanganan',
      'Prosedur perlindungan organisasi',
      'Program edukasi anti-fraud'
    ],
    interfaces: ['Legal', 'Audit Internal', 'Sekretariat', 'Humas'],
    icon: ShieldCheck,
    colorKey: 'blue'
  },
  {
    cluster: 'Tata Kelola & Kepatuhan',
    waketumLabel: 'Wakil Ketua Umum VI',
    name: 'Bidang Audit Internal & Manajemen Risiko',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Audit internal; manajemen risiko; kontrol; kepatuhan; perbaikan proses; independensi assurance.',
    deliverables: [
      'Risk register & risk appetite',
      'Rencana audit tahunan',
      'Temuan & rekomendasi perbaikan',
      'Kontrol internal & compliance monitoring'
    ],
    interfaces: ['Keuangan', 'Legal', 'PMO', 'Digitalisasi'],
    icon: FileCheck2,
    colorKey: 'slate'
  },

  // CLUSTER 7: ESG & SUSTAINABILITY
  {
    cluster: 'Keberlanjutan & Dampak',
    waketumLabel: 'Wakil Ketua Umum VII',
    name: 'Bidang ESG, CSR & Keberlanjutan',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Penguatan keberlanjutan; dampak sosial-ekonomi; tata kelola ESG; program CSR; pelaporan dampak berbasis standar.',
    deliverables: [
      'Kerangka ESG organisasi',
      'Program dampak sosial-ekonomi (desa–kota)',
      'Pengukuran dampak (impact reporting)',
      'Kemitraan CSR dan filantropi'
    ],
    interfaces: ['Strategy Office', 'Pangan', 'Keanggotaan', 'Hubungan Internasional'],
    icon: Leaf,
    colorKey: 'emerald'
  },

  // CLUSTER 8: KOMUNIKASI PUBLIK
  {
    cluster: 'Komunikasi & Ekosistem',
    waketumLabel: 'Wakil Ketua Umum VIII',
    name: 'Bidang Humas, Media, Event & Protokol',
    leadTitle: 'Direktur Bidang',
    leadName: '',
    focus:
      'Manajemen reputasi; komunikasi publik; event nasional/internasional; protokol; kemitraan media; konten resmi.',
    deliverables: [
      'Kalender event (nasional & global)',
      'Media kit & pedoman komunikasi',
      'Protokol acara & tamu internasional',
      'Strategi konten kanal digital'
    ],
    interfaces: ['Sekretariat', 'Digitalisasi', 'Keanggotaan', 'Hubungan Internasional'],
    icon: Megaphone,
    colorKey: 'pink'
  }
]

// ✅ Teritorial & Internasional (NAMA KOSONG)
const territory: TerritoryNode[] = [
  {
    level: 'Bakornas (Pusat)',
    scope: 'Koordinasi nasional; kebijakan; standardisasi; pusat data & program',
    leadTitle: 'Koordinator Nasional',
    leadName: '',
    notes: 'Pusat komando program lintas sektor, lintas wilayah, lintas negara.',
    icon: MapPin
  },
  {
    level: 'Bakorwil (Provinsi/Regional Domestik)',
    scope: 'Koordinasi tingkat provinsi; sinkronisasi program; pembinaan cabang',
    leadTitle: 'Koordinator Wilayah',
    leadName: '',
    icon: MapPin
  },
  {
    level: 'Bakorcab (Kota/Kabupaten)',
    scope: 'Eksekusi program wilayah; layanan anggota; kolaborasi pemda dan mitra lokal',
    leadTitle: 'Koordinator Cabang',
    leadName: '',
    icon: MapPin
  },
  {
    level: 'Bakorancam (Kecamatan)',
    scope: 'Implementasi komunitas; pendampingan UMKM; integrasi data lapangan',
    leadTitle: 'Koordinator Kecamatan',
    leadName: '',
    icon: MapPin
  },
  {
    level: 'Bakordeka (Desa/Kelurahan)',
    scope: 'Unit akar rumput; penguatan produksi; validasi data; aktivasi komunitas',
    leadTitle: 'Koordinator Desa/Kelurahan',
    leadName: '',
    notes: 'Target cakupan: 83.763 desa/kelurahan (Indonesia).',
    icon: MapPin
  },
  {
    level: 'JE-P3 Global Council',
    scope: 'Governing global; standardisasi chapter; diplomasi bisnis; kebijakan internasional',
    leadTitle: 'Sekretaris Global',
    leadName: '',
    icon: Globe
  },
  {
    level: 'Regional Hubs (Benua)',
    scope: 'Asia • Eropa • Afrika • Amerika • Timur Tengah • Oseania',
    leadTitle: 'Direktur Regional',
    leadName: '',
    icon: Globe
  },
  {
    level: 'Country Chapters (195 Negara Target)',
    scope: 'Chapter negara; diaspora desk; hubungan bisnis lintas negara; program ekspor',
    leadTitle: 'Country Director',
    leadName: '',
    icon: Globe
  },
  {
    level: 'City Chapters (Kota Global Prioritas)',
    scope: 'Kota prioritas global; business matching; event; co-creation program',
    leadTitle: 'City Lead',
    leadName: '',
    icon: Globe
  }
]

/* =========================================================
   ✅ ANIMASI
   ========================================================= */

const listVariant = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } }
}

const itemVariant = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } }
}

const fadeIn = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}

/* =========================================================
   ✅ UI COMPONENTS
   ========================================================= */

function AnchorNav() {
  const items = [
    { href: '#strategis', label: 'Dewan' },
    { href: '#harian', label: 'Pimpinan Harian' },
    { href: '#bidang', label: 'Bidang & Direktorat' },
    { href: '#teritorial', label: 'Teritorial & Global' },
    { href: '#catatan', label: 'Catatan' }
  ]

  return (
    <div className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/70 backdrop-blur">
      <div className="container mx-auto px-4 py-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 mr-2">Navigasi:</span>
        {items.map((it) => (
          <a
            key={it.href}
            href={it.href}
            className="text-xs font-semibold px-3 py-1 rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 transition"
          >
            {it.label}
          </a>
        ))}
      </div>
    </div>
  )
}

function EmptyNameBadge() {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
      <span className="w-2 h-2 rounded-full bg-amber-400" />
      Nama dikosongkan (menunggu penetapan)
    </span>
  )
}

function Accordion({
  title,
  subtitle,
  children,
  defaultOpen = false
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start justify-between gap-4 p-5 hover:bg-slate-50 transition text-left"
      >
        <div>
          <div className="text-base font-bold text-slate-900">{title}</div>
          {subtitle ? <div className="text-sm text-slate-600 mt-1">{subtitle}</div> : null}
        </div>
        <ChevronDown className={`w-5 h-5 text-slate-500 mt-1 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="px-5 pb-5">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

/* =========================================================
   ✅ PAGE
   ========================================================= */

export default function BakornasPage() {
  const [query, setQuery] = useState('')

  const filteredDirectorates = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return directorates
    return directorates.filter((d) => {
      const blob = [
        d.cluster,
        d.waketumLabel,
        d.name,
        d.focus,
        d.leadTitle,
        ...d.deliverables,
        ...d.interfaces
      ]
        .join(' ')
        .toLowerCase()
      return blob.includes(q)
    })
  }, [query])

  const directorateCount = directorates.length
  const filteredCount = filteredDirectorates.length

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/25 to-amber-50/25">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-r from-emerald-600 to-amber-600 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white blur-3xl" />
          <div className="absolute -bottom-28 -right-20 w-80 h-80 rounded-full bg-white blur-3xl" />
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeIn}
          className="container mx-auto px-4 py-16 relative"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-white/15 border border-white/20">
              <Building2 className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Bakornas JE-P3</h1>
              <p className="text-emerald-50 text-lg font-semibold">Badan Koordinasi Nasional • Berbasis Internasional</p>
            </div>
          </div>

          <p className="text-xl max-w-3xl text-emerald-50 leading-relaxed">
            Struktur organisasi bertaraf internasional untuk{' '}
            <span className="font-extrabold underline decoration-white/40 underline-offset-4">
              Jaringan Pengusaha Persatuan Pembangunan (JE-P3)
            </span>
            : menghubungkan desa hingga pasar global melalui tata kelola, digitalisasi, dan diplomasi ekonomi.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
              <Globe className="w-4 h-4" /> 195 negara target (Chapter Global)
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
              <MapPin className="w-4 h-4" /> 83.763 desa/kelurahan (Indonesia)
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
              <ShieldCheck className="w-4 h-4" /> Kepatuhan • Risiko • Etik
            </span>
          </div>
        </motion.div>
      </section>

      <AnchorNav />

      <div className="container mx-auto px-4 py-12">
        {/* STRATEGIC LEADERSHIP */}
        <section id="strategis" className="mb-16 scroll-mt-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-xl bg-amber-100">
              <Award className="w-7 h-7 text-amber-700" />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900">Kepemimpinan Strategis (Dewan)</h2>
              <p className="text-slate-600 mt-1">Dewan tidak dihapus & nama tetap ditampilkan.</p>
            </div>
          </div>

          <motion.div
            variants={listVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {strategicLeadership.map((leader, idx) => {
              const Icon = leader.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariant}
                  whileHover={{ y: -4, scale: 1.015 }}
                  className="bg-white rounded-2xl shadow-lg border border-amber-100 p-6 hover:shadow-xl transition-all"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-amber-100 rounded-xl">
                      <Icon className="w-6 h-6 text-amber-700" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-extrabold text-slate-900 text-lg mb-1">{leader.title}</h3>
                      <p className="text-emerald-700 font-bold">{leader.name}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{leader.role}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </section>

        {/* GOVERNING BOARD */}
        <section id="harian" className="mb-16 scroll-mt-24">
          <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-100">
                <Users className="w-7 h-7 text-emerald-700" />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900">Pimpinan Harian Bakornas</h2>
                <p className="text-slate-600 mt-1">Seluruh nama jabatan operasional dikosongkan.</p>
              </div>
            </div>
            <EmptyNameBadge />
          </div>

          <motion.div
            variants={listVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {governingBoard.map((member, idx) => (
              <motion.div
                key={idx}
                variants={itemVariant}
                whileHover={{ y: -4, scale: 1.01 }}
                className="bg-gradient-to-br from-emerald-50 to-amber-50 rounded-2xl shadow-md border border-emerald-100 p-6"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-3 py-1 bg-emerald-600 text-white text-xs font-extrabold rounded-full mb-2">
                      {member.position}
                    </span>
                    <div className="text-xl font-extrabold text-slate-900">
                      {member.name ? member.name : '—'}
                    </div>
                    {!member.name ? <div className="text-xs text-slate-500 mt-1">Menunggu penetapan resmi</div> : null}
                  </div>
                  <div className="p-2 rounded-xl bg-white/60 border border-white/70">
                    <Gavel className="w-5 h-5 text-slate-700" />
                  </div>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">{member.responsibility}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* DIRECTORATES */}
        <section id="bidang" className="mb-16 scroll-mt-24">
          <div className="flex items-start justify-between gap-4 mb-8 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-100">
                <Layers className="w-7 h-7 text-blue-700" />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900">Bidang & Direktorat (Super Lengkap)</h2>
                <p className="text-slate-600 mt-1">
                  Struktur bertaraf internasional; fokus hulu–hilir; desain governance + delivery.
                </p>
              </div>
            </div>

            <div className="min-w-[260px] flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari bidang… (mis. UI/UX, trading, audit)"
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200"
                />
              </div>
              <span className="text-xs font-bold text-slate-600 px-3 py-2 rounded-xl bg-slate-100 border border-slate-200">
                {filteredCount}/{directorateCount}
              </span>
            </div>
          </div>

          <motion.div
            variants={listVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            className="grid lg:grid-cols-2 gap-6"
          >
            {filteredDirectorates.map((d, idx) => {
              const C = COLOR[d.colorKey]
              const Icon = d.icon
              return (
                <motion.div
                  key={`${d.name}-${idx}`}
                  variants={itemVariant}
                  whileHover={{ y: -3, scale: 1.01 }}
                  className={`rounded-2xl border-2 ${C.border} bg-white shadow-sm hover:shadow-lg transition overflow-hidden`}
                >
                  <div className={`p-6 ${C.softBg}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-2xl ${C.iconBg}`}>
                          <Icon className={`w-6 h-6 ${C.iconText}`} />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold ${C.badgeBg} ${C.badgeText}`}>
                              {d.waketumLabel}
                            </span>
                            <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-white/70 border border-white/80 text-slate-700">
                              Cluster: {d.cluster}
                            </span>
                          </div>
                          <h3 className="text-xl font-extrabold text-slate-900 mt-2">{d.name}</h3>
                          <div className="mt-2 text-sm">
                            <span className="font-bold text-slate-700">{d.leadTitle}:</span>{' '}
                            <span className={`font-extrabold ${C.accentText}`}>{d.leadName ? d.leadName : '—'}</span>
                            {!d.leadName ? <span className="text-slate-500"> (menunggu penetapan)</span> : null}
                          </div>
                        </div>
                      </div>

                      <div className="hidden sm:flex flex-col items-end gap-2">
                        <EmptyNameBadge />
                        <span className="text-[11px] font-semibold text-slate-500">
                          Standar internasional: governance • delivery • compliance
                        </span>
                      </div>
                    </div>

                    <p className="text-slate-700 text-sm leading-relaxed mt-4">{d.focus}</p>
                  </div>

                  <div className="p-6 pt-5">
                    <Accordion
                      title="Rincian Deliverables & Interface"
                      subtitle="Output kerja utama dan unit yang wajib terhubung."
                    >
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <div className="text-sm font-extrabold text-slate-900 mb-2 flex items-center gap-2">
                            <FileCheck2 className="w-4 h-4 text-slate-600" /> Deliverables Utama
                          </div>
                          <ul className="space-y-2 text-sm text-slate-700">
                            {d.deliverables.map((x) => (
                              <li key={x} className="flex gap-2">
                                <span className="mt-1 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                                <span>{x}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <div className="text-sm font-extrabold text-slate-900 mb-2 flex items-center gap-2">
                            <Handshake className="w-4 h-4 text-slate-600" /> Interface Wajib
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {d.interfaces.map((x) => (
                              <span
                                key={x}
                                className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 border border-slate-200 text-slate-700"
                              >
                                {x}
                              </span>
                            ))}
                          </div>

                          <div className="mt-5 text-xs text-slate-500 leading-relaxed">
                            Catatan: Interface wajib berarti koordinasi lintas-unit minimal melalui SOP, rapat kinerja, dan integrasi data.
                          </div>
                        </div>
                      </div>
                    </Accordion>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {filteredDirectorates.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-slate-700">
              Tidak ada bidang yang cocok dengan pencarian: <span className="font-extrabold">{query}</span>
            </div>
          ) : null}
        </section>

        {/* TERRITORIAL */}
        <section id="teritorial" className="scroll-mt-24">
          <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-purple-100">
                <Globe className="w-7 h-7 text-purple-700" />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900">Struktur Teritorial & Chapter Internasional</h2>
                <p className="text-slate-600 mt-1">Model berjenjang: pusat → wilayah → cabang → kecamatan → desa → global.</p>
              </div>
            </div>
            <EmptyNameBadge />
          </div>

          <motion.div
            variants={listVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl shadow-lg border border-purple-200 p-8"
          >
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {territory.map((item, idx) => {
                const Icon = item.icon ?? MapPin
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariant}
                    whileHover={{ y: -3, scale: 1.01 }}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-white/60"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-extrabold text-purple-800 text-lg">{item.level}</h4>
                        <p className="text-sm text-slate-600 mt-1">{item.scope}</p>
                      </div>
                      <div className="p-2 rounded-xl bg-purple-100">
                        <Icon className="w-5 h-5 text-purple-700" />
                      </div>
                    </div>

                    <div className="mt-4 text-sm text-slate-700">
                      <span className="font-bold">{item.leadTitle}:</span>{' '}
                      <span className="font-extrabold text-purple-700">{item.leadName ? item.leadName : '—'}</span>
                      {!item.leadName ? <span className="text-slate-500"> (menunggu penetapan)</span> : null}
                    </div>

                    {item.notes ? (
                      <div className="mt-3 text-xs text-slate-500 leading-relaxed">{item.notes}</div>
                    ) : null}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </section>

        {/* CATATAN */}
        <section id="catatan" className="mt-16 scroll-mt-24">
          <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-8">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-slate-100">
                <FileCheck2 className="w-6 h-6 text-slate-700" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-extrabold text-slate-900">Catatan Tata Kelola</h3>
                <p className="text-slate-600 mt-2 leading-relaxed">
                  1) Nama pada jabatan operasional sengaja dikosongkan hingga ada penetapan resmi. <br />
                  2) Struktur ini disusun agar kompatibel dengan praktik internasional: governance, PMO, compliance, security,
                  data-driven policy, serta diplomasi ekonomi. <br />
                  3) Jika ingin “mode publik”, bisa dibuat toggle untuk menyembunyikan rincian deliverables tertentu (sensitif)
                  tanpa mengubah struktur.
                </p>

                <div className="mt-6 grid md:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                    <div className="flex items-center gap-2 font-extrabold text-emerald-800">
                      <TrendingUp className="w-5 h-5" /> Fokus Delivery
                    </div>
                    <p className="text-sm text-emerald-900/80 mt-2">
                      Setiap bidang punya deliverables, interface, dan standar pengendalian kinerja.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                    <div className="flex items-center gap-2 font-extrabold text-amber-800">
                      <ShieldCheck className="w-5 h-5" /> Kepatuhan & Risiko
                    </div>
                    <p className="text-sm text-amber-900/80 mt-2">
                      Legal–Etik–Audit–Cybersecurity menjadi pagar strategis agar organisasi tahan guncangan.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-purple-200 bg-purple-50 p-5">
                    <div className="flex items-center gap-2 font-extrabold text-purple-800">
                      <Globe className="w-5 h-5" /> Skalabilitas Global
                    </div>
                    <p className="text-sm text-purple-900/80 mt-2">
                      Arsitektur chapter: global council → hub benua → country chapter → city chapter.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-16 bg-gradient-to-r from-emerald-600 to-amber-600 rounded-3xl shadow-2xl p-12 text-center text-white">
          <TrendingUp className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-extrabold mb-4">JE-P3 • Organisasi Ekosistem Bisnis Bertaraf Internasional</h2>
          <p className="text-xl text-emerald-50 mb-8 max-w-3xl mx-auto leading-relaxed">
            Dari tata kelola → digitalisasi → supply chain → trading global. Struktur ini siap dioperasionalkan melalui PMO,
            KPI/OKR, dan integrasi data lintas wilayah & lintas negara.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://www.pppbisnis.com/"
              target="_blank"
              rel="noreferrer"
              className="bg-white text-emerald-700 px-8 py-4 rounded-full font-extrabold text-lg hover:shadow-2xl hover:scale-[1.02] transition-all"
            >
              Kembali ke Situs Utama
            </a>
            <a
              href="#bidang"
              className="bg-white/15 border border-white/25 text-white px-8 py-4 rounded-full font-extrabold text-lg hover:bg-white/20 hover:shadow-2xl transition-all"
            >
              Lihat Bidang & Direktorat
            </a>
          </div>

          <div className="mt-6 text-sm text-emerald-50/90">
            *Tombol & tautan dapat diganti sesuai flow registrasi internal JE-P3 (SSO/CRM/Portal Anggota).
          </div>
        </section>
      </div>
    </main>
  )
}
