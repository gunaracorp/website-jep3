'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Building2,
  MapPin,
  Globe,
  Search,
  ChevronDown,
  ShieldCheck,
  Network,
  TrendingUp,
  Database,
  Award
} from 'lucide-react'

type Region = 'Sumatera' | 'Jawa' | 'Bali-Nusra' | 'Kalimantan' | 'Sulawesi' | 'Maluku' | 'Papua'

type Province = {
  name: string
  code: string
  capital?: string
  region: Region
  coordinatorTitle: string
  coordinatorName: string
  notes: string
  priorities: string[]
}

const REGIONS: { key: Region; label: string; hint: string }[] = [
  { key: 'Sumatera', label: 'Sumatera', hint: 'Koridor barat: pangan, logistik pelabuhan, trading regional' },
  { key: 'Jawa', label: 'Jawa', hint: 'Pusat pasar, industri, digitalisasi, dan pembiayaan' },
  { key: 'Bali-Nusra', label: 'Bali–Nusra', hint: 'Jasa, pariwisata bisnis, agro premium, event global' },
  { key: 'Kalimantan', label: 'Kalimantan', hint: 'Hilirisasi, konektivitas hub, logistik & ESG' },
  { key: 'Sulawesi', label: 'Sulawesi', hint: 'Komoditas unggulan, perikanan, ekspor & antarpulau' },
  { key: 'Maluku', label: 'Maluku', hint: 'Maritim, perikanan, supply chain kepulauan' },
  { key: 'Papua', label: 'Papua', hint: 'Konektivitas, ekonomi inklusif, ketahanan pangan & maritim' }
]

// 38 provinsi (copy dari struktur kamu, nama koordinator kosong)
const PROVINCES: Province[] = [
  // Sumatera (10)
  { name: 'Aceh', code: 'ID-AC', region: 'Sumatera', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Penguatan konektivitas komoditas dan perdagangan lintas koridor barat.', priorities: ['Pangan & agro', 'UMKM', 'Trading regional', 'Logistik'] },
  { name: 'Sumatera Utara', code: 'ID-SU', region: 'Sumatera', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Node hub pelabuhan & perdagangan; penguatan supply–trade.', priorities: ['Trading', 'Logistik', 'Pangan', 'Jasa'] },
  { name: 'Sumatera Barat', code: 'ID-SB', region: 'Sumatera', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Penguatan produksi agro dan integrasi ke pasar nasional.', priorities: ['Pangan & agro', 'Koperasi/UMKM', 'Digitalisasi', 'Trading'] },
  { name: 'Riau', code: 'ID-RI', region: 'Sumatera', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Konektivitas industri & komoditas; perkuat rantai pasok.', priorities: ['Logistik', 'Trading', 'Kemitraan', 'ESG'] },
  { name: 'Kepulauan Riau', code: 'ID-KR', region: 'Sumatera', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Pusat konektivitas maritim; integrasi perdagangan lintas batas.', priorities: ['Trading internasional', 'Logistik maritim', 'Jasa', 'Kemitraan'] },
  { name: 'Jambi', code: 'ID-JA', region: 'Sumatera', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Penguatan komoditas dan akses pasar nasional.', priorities: ['Pangan & agro', 'UMKM', 'Logistik', 'Trading'] },
  { name: 'Sumatera Selatan', code: 'ID-SS', region: 'Sumatera', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Orkestrasi koridor distribusi dan penguatan gudang/hub.', priorities: ['Logistik', 'Pangan', 'Trading', 'Digitalisasi'] },
  { name: 'Kepulauan Bangka Belitung', code: 'ID-BB', region: 'Sumatera', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Konektivitas kepulauan; penguatan supply chain maritim.', priorities: ['Logistik maritim', 'UMKM', 'Trading', 'ESG'] },
  { name: 'Bengkulu', code: 'ID-BE', region: 'Sumatera', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Pemberdayaan ekonomi daerah; akselerasi akses pasar.', priorities: ['Pangan', 'Koperasi/UMKM', 'Jasa', 'Digitalisasi'] },
  { name: 'Lampung', code: 'ID-LA', region: 'Sumatera', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Gerbang Sumatera–Jawa; pusat distribusi & pangan.', priorities: ['Pangan', 'Logistik', 'Trading', 'Koperasi/UMKM'] },

  // Jawa (6)
  { name: 'DKI Jakarta', code: 'ID-JK', region: 'Jawa', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Pusat koordinasi pasar, pembiayaan, dan diplomasi bisnis.', priorities: ['Kemitraan', 'Trading', 'Digitalisasi', 'Jasa'] },
  { name: 'Banten', code: 'ID-BT', region: 'Jawa', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Konektivitas industri & logistik; gerbang barat Jawa.', priorities: ['Logistik', 'Trading', 'Industri/Jasa', 'Digitalisasi'] },
  { name: 'Jawa Barat', code: 'ID-JB', region: 'Jawa', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Skala UMKM besar; penguatan supply–digital–marketplace.', priorities: ['Digitalisasi', 'UMKM', 'Pangan', 'Trading'] },
  { name: 'Jawa Tengah', code: 'ID-JT', region: 'Jawa', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Eksekusi program hulu–hilir; penguatan klaster produksi.', priorities: ['Pangan', 'UMKM', 'Logistik', 'Pelatihan'] },
  { name: 'DI Yogyakarta', code: 'ID-YO', region: 'Jawa', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Pusat inovasi & talenta; penguatan edukasi & branding produk.', priorities: ['Pelatihan', 'Digitalisasi', 'UMKM', 'Branding'] },
  { name: 'Jawa Timur', code: 'ID-JI', region: 'Jawa', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Hub perdagangan timur; konektivitas pelabuhan & supply chain.', priorities: ['Trading', 'Logistik', 'Pangan', 'Jasa'] },

  // Bali–Nusra (3)
  { name: 'Bali', code: 'ID-BA', region: 'Bali-Nusra', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Pusat event global; jasa & pariwisata bisnis.', priorities: ['Jasa', 'Event global', 'Trading', 'Branding'] },
  { name: 'Nusa Tenggara Barat', code: 'ID-NB', region: 'Bali-Nusra', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Agro, pariwisata, dan penguatan UMKM berbasis komunitas.', priorities: ['Pangan', 'UMKM', 'Jasa', 'Logistik'] },
  { name: 'Nusa Tenggara Timur', code: 'ID-NT', region: 'Bali-Nusra', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Konektivitas kepulauan; penguatan distribusi dan offtaker.', priorities: ['Logistik', 'Pangan', 'Trading', 'Kemitraan'] },

  // Kalimantan (5)
  { name: 'Kalimantan Barat', code: 'ID-KB', region: 'Kalimantan', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Koridor perbatasan; perdagangan dan logistik lintas wilayah.', priorities: ['Trading', 'Logistik', 'Kemitraan', 'ESG'] },
  { name: 'Kalimantan Tengah', code: 'ID-KT', region: 'Kalimantan', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Penguatan supply chain dan program ekonomi inklusif.', priorities: ['Pangan', 'Logistik', 'UMKM', 'ESG'] },
  { name: 'Kalimantan Selatan', code: 'ID-KS', region: 'Kalimantan', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Hub distribusi; integrasi transport–gudang.', priorities: ['Logistik', 'Trading', 'Digitalisasi', 'UMKM'] },
  { name: 'Kalimantan Timur', code: 'ID-KI', region: 'Kalimantan', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Hilirisasi & konektivitas; standar ESG ketat.', priorities: ['Hilirisasi', 'ESG', 'Logistik', 'Kemitraan'] },
  { name: 'Kalimantan Utara', code: 'ID-KU', region: 'Kalimantan', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Perbatasan & maritim; konektivitas rantai pasok.', priorities: ['Logistik', 'Trading', 'Pangan', 'Kemitraan'] },

  // Sulawesi (6)
  { name: 'Sulawesi Utara', code: 'ID-SA', region: 'Sulawesi', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Perikanan dan akses pasar ekspor; konektivitas maritim.', priorities: ['Perikanan', 'Trading ekspor', 'Logistik', 'UMKM'] },
  { name: 'Gorontalo', code: 'ID-GO', region: 'Sulawesi', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Penguatan komoditas unggulan dan rantai pasok.', priorities: ['Pangan', 'UMKM', 'Logistik', 'Pelatihan'] },
  { name: 'Sulawesi Tengah', code: 'ID-ST', region: 'Sulawesi', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Konektivitas antarpulau; penguatan klaster produksi.', priorities: ['Logistik', 'Pangan', 'Trading', 'ESG'] },
  { name: 'Sulawesi Barat', code: 'ID-SR', region: 'Sulawesi', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Penguatan distribusi dan UMKM berbasis komunitas.', priorities: ['UMKM', 'Pangan', 'Logistik', 'Digitalisasi'] },
  { name: 'Sulawesi Selatan', code: 'ID-SN', region: 'Sulawesi', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Hub Makassar; pusat logistik & trading kawasan timur.', priorities: ['Trading', 'Logistik', 'Jasa', 'Digitalisasi'] },
  { name: 'Sulawesi Tenggara', code: 'ID-SG', region: 'Sulawesi', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Penguatan komoditas dan koneksi pasar.', priorities: ['Pangan', 'Trading', 'Logistik', 'UMKM'] },

  // Maluku (2)
  { name: 'Maluku', code: 'ID-MA', region: 'Maluku', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Kepulauan; fokus supply chain maritim dan perikanan.', priorities: ['Perikanan', 'Logistik maritim', 'Trading', 'ESG'] },
  { name: 'Maluku Utara', code: 'ID-MU', region: 'Maluku', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Konektivitas pelabuhan dan penguatan rantai pasok kepulauan.', priorities: ['Logistik', 'Trading', 'UMKM', 'ESG'] },

  // Papua (6)
  { name: 'Papua', code: 'ID-PA', region: 'Papua', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Konektivitas dan ekonomi inklusif; integrasi data lapangan.', priorities: ['Logistik', 'Pangan', 'Kemitraan', 'ESG'] },
  { name: 'Papua Barat', code: 'ID-PB', region: 'Papua', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Maritim & perdagangan; penguatan supply chain wilayah.', priorities: ['Trading', 'Logistik', 'Perikanan', 'ESG'] },
  { name: 'Papua Selatan', code: 'ID-PS', region: 'Papua', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Ketahanan pangan & konektivitas; orkestrasi program hulu–hilir.', priorities: ['Pangan', 'Logistik', 'UMKM', 'Kemitraan'] },
  { name: 'Papua Tengah', code: 'ID-PT', region: 'Papua', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Akselerasi supply chain dan akses layanan ekonomi.', priorities: ['Logistik', 'Pangan', 'ESG', 'Digitalisasi'] },
  { name: 'Papua Pegunungan', code: 'ID-PP', region: 'Papua', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Aksesibilitas dan ekonomi inklusif; penguatan konektivitas & layanan.', priorities: ['Logistik', 'Pangan', 'Koperasi/UMKM', 'Pelatihan'] },
  { name: 'Papua Barat Daya', code: 'ID-PD', region: 'Papua', coordinatorTitle: 'Koordinator Bakorwil Provinsi', coordinatorName: '', notes: 'Maritim dan hub perdagangan; integrasi supply chain kawasan.', priorities: ['Trading', 'Logistik maritim', 'Jasa', 'ESG'] }
]

const listVariant = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }
const itemVariant = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: 'easeOut' } } }

function EmptyNamePill() {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-full bg-emerald-700 text-white border border-emerald-800 shadow-sm">
      <span className="w-2 h-2 rounded-full bg-amber-300" />
      Nama koordinator: menunggu penetapan
    </span>
  )
}

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-2xl border border-emerald-100 bg-white shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 p-4 hover:bg-emerald-50/40 transition text-left"
      >
        <div className="font-bold text-slate-900">{title}</div>
        <ChevronDown className={`w-5 h-5 text-slate-500 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="px-4 pb-4">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

function regionBadge(region: Region) {
  // semua class statis (aman untuk Tailwind build)
  switch (region) {
    case 'Sumatera':
      return 'bg-emerald-50 text-emerald-800 border-emerald-100'
    case 'Jawa':
      return 'bg-amber-50 text-amber-800 border-amber-100'
    case 'Bali-Nusra':
      return 'bg-emerald-50 text-emerald-800 border-emerald-100'
    case 'Kalimantan':
      return 'bg-amber-50 text-amber-800 border-amber-100'
    case 'Sulawesi':
      return 'bg-emerald-50 text-emerald-800 border-emerald-100'
    case 'Maluku':
      return 'bg-amber-50 text-amber-800 border-amber-100'
    case 'Papua':
      return 'bg-emerald-50 text-emerald-800 border-emerald-100'
  }
}

export default function BakorwilPage() {
  const [activeRegion, setActiveRegion] = useState<Region>('Jawa')
  const [q, setQ] = useState('')

  const regionProvinces = useMemo(() => PROVINCES.filter((p) => p.region === activeRegion), [activeRegion])

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return regionProvinces
    return regionProvinces.filter((p) =>
      [p.name, p.code, p.region, p.notes, ...p.priorities].join(' ').toLowerCase().includes(query)
    )
  }, [q, regionProvinces])

  const total = PROVINCES.length
  const countRegion = regionProvinces.length
  const countFiltered = filtered.length

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-amber-50/30">
      {/* HERO — seragam bakornas */}
      <section className="bg-gradient-to-r from-emerald-600 to-amber-600 text-white py-16">
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="container mx-auto px-4"
        >
          <div className="flex items-center gap-4 mb-4">
            <Building2 className="w-12 h-12" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold">Bakorwil JE-P3</h1>
              <p className="text-emerald-50 text-lg">Badan Koordinasi Wilayah • 38 Provinsi</p>
            </div>
          </div>

          <p className="text-xl max-w-4xl text-emerald-50 leading-relaxed">
            Struktur Bakorwil per wilayah untuk memastikan eksekusi program, konsolidasi data lapangan,
            dan koordinasi lintas provinsi. <span className="font-bold">Nama koordinator dikosongkan</span> hingga penetapan resmi.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
              <Globe className="w-4 h-4" /> 38 Provinsi
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
              <Network className="w-4 h-4" /> Orkestrasi Program
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
              <ShieldCheck className="w-4 h-4" /> Kepatuhan & Risiko
            </span>
          </div>
        </motion.div>
      </section>

      {/* Controls */}
      <div className="sticky top-0 z-30 border-b border-emerald-100 bg-white/80 backdrop-blur">
        <div className="container mx-auto px-4 py-3 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-700" />
              <div className="text-sm font-bold text-slate-900">
                Wilayah aktif: <span className="text-slate-700">{activeRegion}</span>
              </div>
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800">
                {countFiltered}/{countRegion}
              </span>
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-800">
                Total: {total}
              </span>
            </div>

            <EmptyNamePill />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {REGIONS.map((r) => {
              const active = r.key === activeRegion
              return (
                <button
                  key={r.key}
                  onClick={() => setActiveRegion(r.key)}
                  className={[
                    'px-4 py-2 rounded-full text-sm font-semibold transition border',
                    active
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  ].join(' ')}
                  title={r.hint}
                >
                  {r.label}
                </button>
              )
            })}

            <div className="flex-1 min-w-[240px] relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari provinsi… (mis: Papua, ID-JK)"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-10">
        {/* Region Spotlight */}
        <motion.section
          key={activeRegion}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="rounded-3xl border border-emerald-100 bg-white shadow-lg p-7 md:p-8"
        >
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div className="min-w-[260px]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 border border-amber-100 text-amber-800">
                <Award className="w-4 h-4" />
                Regional Hub • {activeRegion}
              </div>

              <h2 className="text-2xl md:text-3xl font-bold mt-3 text-slate-900">Bakorwil {activeRegion}</h2>
              <p className="text-slate-600 mt-2 leading-relaxed max-w-2xl">
                Mandat: orkestrasi KPI & program lintas provinsi, integrasi data lapangan, dan eskalasi risiko.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-semibold">
                  Input: Data Wilayah
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-800 text-xs font-semibold">
                  Orkestrasi: SOP & KPI
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-semibold">
                  Output: Dampak Ekonomi
                </span>
              </div>
            </div>

            <div className="flex-1 min-w-[280px]">
              <div className="grid md:grid-cols-3 gap-3">
                {[
                  { label: 'Input', desc: 'Data & kebutuhan wilayah', icon: Database },
                  { label: 'Orkestrasi', desc: 'SOP, KPI, PMO', icon: Network },
                  { label: 'Output', desc: 'Dampak ekonomi', icon: TrendingUp }
                ].map((x) => {
                  const I = x.icon
                  return (
                    <div key={x.label} className="rounded-2xl bg-gradient-to-br from-emerald-50 to-amber-50 border border-emerald-100 p-4">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-xl bg-white border border-emerald-100">
                          <I className="w-4 h-4 text-emerald-700" />
                        </div>
                        <div className="font-bold text-slate-900">{x.label}</div>
                      </div>
                      <div className="text-sm text-slate-700 mt-2 leading-relaxed">{x.desc}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 text-xs text-slate-500">
            Catatan: Data provinsi bersifat struktural. Nama koordinator akan diisi setelah SK/penetapan resmi.
          </div>
        </motion.section>

        {/* Province grid */}
        <section className="mt-8">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-5">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Daftar Provinsi ({activeRegion})</h3>
              <p className="text-slate-600 mt-1">
                Menampilkan {countFiltered} provinsi di wilayah {activeRegion}.
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-700">
              Mode publik: nama disembunyikan
            </span>
          </div>

          <motion.div
            variants={listVariant}
            initial="hidden"
            animate="show"
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((p) => (
              <motion.div
                key={p.code}
                variants={itemVariant}
                whileHover={{ y: -4, scale: 1.01 }}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition overflow-hidden"
              >
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-slate-500">{p.code}</div>
                      <div className="text-lg font-bold text-slate-900">{p.name}</div>

                      <div className="mt-2 text-sm text-slate-700">
                        <span className="font-semibold">{p.coordinatorTitle}:</span>{' '}
                        <span className="font-bold text-emerald-700">{p.coordinatorName ? p.coordinatorName : '—'}</span>
                        {!p.coordinatorName ? <span className="text-slate-500"> (menunggu penetapan)</span> : null}
                      </div>
                    </div>

                    <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-100">
                      <MapPin className="w-5 h-5 text-emerald-700" />
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">{p.notes}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${regionBadge(p.region)}`}>
                      Wilayah: {p.region}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-200">
                      Status: Draft
                    </span>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Accordion title="Prioritas Program (ringkas)">
                    <ul className="space-y-2 text-sm text-slate-700">
                      {p.priorities.map((x) => (
                        <li key={x} className="flex gap-2">
                          <span className="mt-2 w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                          <span>{x}</span>
                        </li>
                      ))}
                    </ul>
                  </Accordion>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filtered.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-slate-700">
              Tidak ada provinsi yang cocok dengan pencarian: <span className="font-bold">{q}</span>
            </div>
          ) : null}
        </section>

        {/* CTA — seragam bakornas */}
        <section className="mt-12 bg-gradient-to-r from-emerald-600 to-amber-600 rounded-3xl shadow-2xl p-10 text-center text-white">
          <TrendingUp className="w-14 h-14 mx-auto mb-4" />
          <h5 className="text-2xl md:text-3xl font-bold">Bakorwil • Struktur 38 Provinsi</h5>
          <p className="text-lg text-emerald-50 mt-3 max-w-3xl mx-auto leading-relaxed">
            Siap dinaikkan ke mode operasional: pengisian nama koordinator, penetapan KPI wilayah,
            mapping program per provinsi, dan integrasi data lapangan untuk pelaporan dampak.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://www.pppbisnis.com/"
              target="_blank"
              rel="noreferrer"
              className="bg-white text-emerald-700 px-8 py-4 rounded-full font-bold hover:shadow-2xl hover:scale-[1.02] transition"
            >
              Kembali ke Situs Utama
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-white/15 border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/20 hover:shadow-2xl transition"
            >
              Ke Atas
            </button>
          </div>

          <div className="mt-5 text-xs text-emerald-50/80">
            *Nama koordinator disembunyikan sampai penetapan resmi (SK).
          </div>
        </section>
      </div>
    </main>
  )
}
