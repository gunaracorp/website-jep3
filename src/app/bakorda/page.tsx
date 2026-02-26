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
  Landmark,
  Layers,
  BadgeCheck
} from 'lucide-react'

/* =========================================================
   BAKORDA — Badan Koordinasi Daerah (Kabupaten/Kota)
   - Tema SERAGAM: Emerald ↔ Amber (seperti Bakornas/Bakorwil)
   - Build-safe: no dynamic Tailwind classes
   - Scalable: pilih Provinsi → list Kab/Kota (struktur siap isi)
   - Semua nama koordinator dikosongkan
   ========================================================= */

type ProvinceKey =
  | 'Aceh'
  | 'Sumatera Utara'
  | 'Sumatera Barat'
  | 'Riau'
  | 'Kepulauan Riau'
  | 'Jambi'
  | 'Sumatera Selatan'
  | 'Kepulauan Bangka Belitung'
  | 'Bengkulu'
  | 'Lampung'
  | 'DKI Jakarta'
  | 'Banten'
  | 'Jawa Barat'
  | 'Jawa Tengah'
  | 'DI Yogyakarta'
  | 'Jawa Timur'
  | 'Bali'
  | 'Nusa Tenggara Barat'
  | 'Nusa Tenggara Timur'
  | 'Kalimantan Barat'
  | 'Kalimantan Tengah'
  | 'Kalimantan Selatan'
  | 'Kalimantan Timur'
  | 'Kalimantan Utara'
  | 'Sulawesi Utara'
  | 'Gorontalo'
  | 'Sulawesi Tengah'
  | 'Sulawesi Barat'
  | 'Sulawesi Selatan'
  | 'Sulawesi Tenggara'
  | 'Maluku'
  | 'Maluku Utara'
  | 'Papua'
  | 'Papua Barat'
  | 'Papua Selatan'
  | 'Papua Tengah'
  | 'Papua Pegunungan'
  | 'Papua Barat Daya'

type ProvinceMeta = {
  key: ProvinceKey
  code: string
  region:
    | 'Sumatera'
    | 'Jawa'
    | 'Bali-Nusra'
    | 'Kalimantan'
    | 'Sulawesi'
    | 'Maluku'
    | 'Papua'
  hint: string
}

type CityRegency = {
  name: string
  type: 'Kabupaten' | 'Kota'
  province: ProvinceKey
  coordinatorTitle: string
  coordinatorName: string // kosong
  notes: string
  priorities: string[]
}

const PROVINCES: ProvinceMeta[] = [
  // Sumatera
  { key: 'Aceh', code: 'ID-AC', region: 'Sumatera', hint: 'Koridor barat: pangan, logistik pelabuhan, trading regional' },
  { key: 'Sumatera Utara', code: 'ID-SU', region: 'Sumatera', hint: 'Hub pelabuhan & perdagangan; supply–trade' },
  { key: 'Sumatera Barat', code: 'ID-SB', region: 'Sumatera', hint: 'Agro & integrasi pasar nasional' },
  { key: 'Riau', code: 'ID-RI', region: 'Sumatera', hint: 'Industri & komoditas; rantai pasok' },
  { key: 'Kepulauan Riau', code: 'ID-KR', region: 'Sumatera', hint: 'Konektivitas maritim; lintas batas' },
  { key: 'Jambi', code: 'ID-JA', region: 'Sumatera', hint: 'Komoditas & akses pasar nasional' },
  { key: 'Sumatera Selatan', code: 'ID-SS', region: 'Sumatera', hint: 'Koridor distribusi; gudang/hub' },
  { key: 'Kepulauan Bangka Belitung', code: 'ID-BB', region: 'Sumatera', hint: 'Supply chain maritim kepulauan' },
  { key: 'Bengkulu', code: 'ID-BE', region: 'Sumatera', hint: 'Pemberdayaan ekonomi daerah' },
  { key: 'Lampung', code: 'ID-LA', region: 'Sumatera', hint: 'Gerbang Sumatera–Jawa; distribusi & pangan' },

  // Jawa
  { key: 'DKI Jakarta', code: 'ID-JK', region: 'Jawa', hint: 'Pasar, pembiayaan, diplomasi bisnis' },
  { key: 'Banten', code: 'ID-BT', region: 'Jawa', hint: 'Industri & logistik; gerbang barat Jawa' },
  { key: 'Jawa Barat', code: 'ID-JB', region: 'Jawa', hint: 'UMKM skala besar; supply–digital–market' },
  { key: 'Jawa Tengah', code: 'ID-JT', region: 'Jawa', hint: 'Eksekusi hulu–hilir; klaster produksi' },
  { key: 'DI Yogyakarta', code: 'ID-YO', region: 'Jawa', hint: 'Inovasi & talenta; edukasi & branding' },
  { key: 'Jawa Timur', code: 'ID-JI', region: 'Jawa', hint: 'Hub perdagangan timur; pelabuhan & supply chain' },

  // Bali–Nusra
  { key: 'Bali', code: 'ID-BA', region: 'Bali-Nusra', hint: 'Event global; jasa & pariwisata bisnis' },
  { key: 'Nusa Tenggara Barat', code: 'ID-NB', region: 'Bali-Nusra', hint: 'Agro, pariwisata, UMKM komunitas' },
  { key: 'Nusa Tenggara Timur', code: 'ID-NT', region: 'Bali-Nusra', hint: 'Kepulauan; distribusi & offtaker' },

  // Kalimantan
  { key: 'Kalimantan Barat', code: 'ID-KB', region: 'Kalimantan', hint: 'Perbatasan; perdagangan & logistik lintas wilayah' },
  { key: 'Kalimantan Tengah', code: 'ID-KT', region: 'Kalimantan', hint: 'Supply chain & ekonomi inklusif' },
  { key: 'Kalimantan Selatan', code: 'ID-KS', region: 'Kalimantan', hint: 'Hub distribusi; integrasi transport–gudang' },
  { key: 'Kalimantan Timur', code: 'ID-KI', region: 'Kalimantan', hint: 'Hilirisasi; ESG; konektivitas' },
  { key: 'Kalimantan Utara', code: 'ID-KU', region: 'Kalimantan', hint: 'Perbatasan & maritim; rantai pasok' },

  // Sulawesi
  { key: 'Sulawesi Utara', code: 'ID-SA', region: 'Sulawesi', hint: 'Perikanan & ekspor; konektivitas maritim' },
  { key: 'Gorontalo', code: 'ID-GO', region: 'Sulawesi', hint: 'Komoditas unggulan; rantai pasok' },
  { key: 'Sulawesi Tengah', code: 'ID-ST', region: 'Sulawesi', hint: 'Antarpulau; klaster produksi' },
  { key: 'Sulawesi Barat', code: 'ID-SR', region: 'Sulawesi', hint: 'Distribusi; UMKM komunitas' },
  { key: 'Sulawesi Selatan', code: 'ID-SN', region: 'Sulawesi', hint: 'Hub kawasan timur; logistik & trading' },
  { key: 'Sulawesi Tenggara', code: 'ID-SG', region: 'Sulawesi', hint: 'Komoditas & koneksi pasar' },

  // Maluku
  { key: 'Maluku', code: 'ID-MA', region: 'Maluku', hint: 'Maritim; supply chain perikanan' },
  { key: 'Maluku Utara', code: 'ID-MU', region: 'Maluku', hint: 'Pelabuhan; rantai pasok kepulauan' },

  // Papua
  { key: 'Papua', code: 'ID-PA', region: 'Papua', hint: 'Konektivitas; ekonomi inklusif; integrasi data' },
  { key: 'Papua Barat', code: 'ID-PB', region: 'Papua', hint: 'Maritim & perdagangan; supply chain' },
  { key: 'Papua Selatan', code: 'ID-PS', region: 'Papua', hint: 'Ketahanan pangan; program hulu–hilir' },
  { key: 'Papua Tengah', code: 'ID-PT', region: 'Papua', hint: 'Supply chain; akses layanan ekonomi' },
  { key: 'Papua Pegunungan', code: 'ID-PP', region: 'Papua', hint: 'Aksesibilitas; konektivitas & layanan' },
  { key: 'Papua Barat Daya', code: 'ID-PD', region: 'Papua', hint: 'Maritim; hub perdagangan; supply chain' }
]

/**
 * DATASET KAB/KOTA (SCALABLE)
 * Untuk menjaga repo tetap ringan + mudah maintenance, kita mulai dari:
 * - default: placeholder struktural (3-6 item per provinsi untuk demo)
 * - kamu bisa isi lengkap per provinsi kapan pun tanpa ubah UI.
 */
const CITY_REGENCY_SEED: CityRegency[] = [
  // Contoh Jawa Barat (demo)
  { name: 'Bandung', type: 'Kota', province: 'Jawa Barat', coordinatorTitle: 'Koordinator Bakorda Kota', coordinatorName: '', notes: 'Node industri kreatif; integrasi UMKM dan digitalisasi.', priorities: ['UMKM', 'Digitalisasi', 'Trading', 'Pelatihan'] },
  { name: 'Bekasi', type: 'Kota', province: 'Jawa Barat', coordinatorTitle: 'Koordinator Bakorda Kota', coordinatorName: '', notes: 'Koridor industri & logistik; konektivitas supply chain.', priorities: ['Logistik', 'Trading', 'Kemitraan', 'Kepatuhan'] },
  { name: 'Bogor', type: 'Kota', province: 'Jawa Barat', coordinatorTitle: 'Koordinator Bakorda Kota', coordinatorName: '', notes: 'Agro–pangan dan layanan; akselerasi pasar lokal.', priorities: ['Pangan', 'Jasa', 'UMKM', 'Digitalisasi'] },

  // Contoh DKI Jakarta (demo)
  { name: 'Jakarta Pusat', type: 'Kota', province: 'DKI Jakarta', coordinatorTitle: 'Koordinator Bakorda Kota', coordinatorName: '', notes: 'Koordinasi kelembagaan; pusat kemitraan & pembiayaan.', priorities: ['Kemitraan', 'Pembiayaan', 'Digitalisasi', 'Kepatuhan'] },
  { name: 'Jakarta Selatan', type: 'Kota', province: 'DKI Jakarta', coordinatorTitle: 'Koordinator Bakorda Kota', coordinatorName: '', notes: 'Hub layanan & ekosistem startup; program talent & scale-up.', priorities: ['Digitalisasi', 'Jasa', 'Pelatihan', 'Kemitraan'] },

  // Contoh Papua (demo)
  { name: 'Jayapura', type: 'Kota', province: 'Papua', coordinatorTitle: 'Koordinator Bakorda Kota', coordinatorName: '', notes: 'Konektivitas layanan; integrasi data program lapangan.', priorities: ['Logistik', 'Pangan', 'Kemitraan', 'ESG'] }
]

const listVariant = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }
const itemVariant = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: 'easeOut' } } }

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

function EmptyNamePill() {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-full bg-emerald-700 text-white border border-emerald-800 shadow-sm">
      <span className="w-2 h-2 rounded-full bg-amber-300" />
      Nama koordinator: menunggu penetapan
    </span>
  )
}

function regionPill(region: ProvinceMeta['region']) {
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

function buildSeedForProvince(province: ProvinceKey) {
  // Jika tidak ada data seed, tetap tampilkan struktur placeholder agar page "hidup"
  return [
    {
      name: `Contoh 1 (${province})`,
      type: 'Kabupaten' as const,
      province,
      coordinatorTitle: 'Koordinator Bakorda Kabupaten',
      coordinatorName: '',
      notes: 'Template struktural — siap diisi daftar kabupaten/kota resmi.',
      priorities: ['Pangan', 'UMKM', 'Logistik', 'Digitalisasi']
    },
    {
      name: `Contoh 2 (${province})`,
      type: 'Kota' as const,
      province,
      coordinatorTitle: 'Koordinator Bakorda Kota',
      coordinatorName: '',
      notes: 'Template struktural — siap diisi daftar kabupaten/kota resmi.',
      priorities: ['Trading', 'Jasa', 'Kemitraan', 'Kepatuhan']
    }
  ]
}

export default function BakordaPage() {
  const [activeProvince, setActiveProvince] = useState<ProvinceKey>('Jawa Barat')
  const [q, setQ] = useState('')

  const provinceMeta = useMemo(
    () => PROVINCES.find((p) => p.key === activeProvince) ?? PROVINCES[0],
    [activeProvince]
  )

  const baseList = useMemo(() => {
    const seed = CITY_REGENCY_SEED.filter((x) => x.province === activeProvince)
    return seed.length > 0 ? seed : buildSeedForProvince(activeProvince)
  }, [activeProvince])

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return baseList
    return baseList.filter((x) => [x.name, x.type, x.province, x.notes, ...x.priorities].join(' ').toLowerCase().includes(query))
  }, [q, baseList])

  const totalProvinces = PROVINCES.length

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-amber-50/30">
      {/* HERO — seragam */}
      <section className="bg-gradient-to-r from-emerald-600 to-amber-600 text-white py-16">
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="container mx-auto px-4"
        >
          <div className="flex items-center gap-4 mb-4">
            <Landmark className="w-12 h-12" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold">Bakorda JE-P3</h1>
              <p className="text-emerald-50 text-lg">Badan Koordinasi Daerah • Kabupaten/Kota</p>
            </div>
          </div>

          <p className="text-xl max-w-4xl text-emerald-50 leading-relaxed">
            Struktur Bakorda untuk eksekusi lapangan level kabupaten/kota: konsolidasi anggota, eksekusi program,
            pelaporan KPI, dan eskalasi risiko. <span className="font-bold">Nama koordinator dikosongkan</span> hingga penetapan resmi.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
              <Globe className="w-4 h-4" /> 38 Provinsi (Pivot)
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
              <Layers className="w-4 h-4" /> Kabupaten/Kota (Scale)
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
              <ShieldCheck className="w-4 h-4" /> Kepatuhan • Risiko • Integritas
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
                Provinsi aktif: <span className="text-slate-700">{activeProvince}</span>
              </div>

              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800">
                {filtered.length}/{baseList.length}
              </span>

              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-800">
                Provinsi: {totalProvinces}
              </span>

              <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${regionPill(provinceMeta.region)}`}>
                Region: {provinceMeta.region}
              </span>
            </div>

            <EmptyNamePill />
          </div>

          {/* Province selector + Search */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="min-w-[260px]">
              <select
                value={activeProvince}
                onChange={(e) => setActiveProvince(e.target.value as ProvinceKey)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200 font-semibold text-slate-800"
              >
                {PROVINCES.map((p) => (
                  <option key={p.code} value={p.key}>
                    {p.key} ({p.code})
                  </option>
                ))}
              </select>
              <div className="text-xs text-slate-500 mt-1">{provinceMeta.hint}</div>
            </div>

            <div className="flex-1 min-w-[240px] relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari kabupaten/kota… (mis: Bandung, Jayapura, Kota)"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-10">
        {/* Operational framework */}
        <motion.section
          key={activeProvince}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="rounded-3xl border border-emerald-100 bg-white shadow-lg p-7 md:p-8"
        >
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div className="min-w-[260px]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 border border-amber-100 text-amber-800">
                <BadgeCheck className="w-4 h-4" />
                Mode Operasional Bakorda
              </div>

              <h2 className="text-2xl md:text-3xl font-bold mt-3 text-slate-900">
                Bakorda {activeProvince}
              </h2>

              <p className="text-slate-600 mt-2 leading-relaxed max-w-2xl">
                Fokus level kabupaten/kota: eksekusi program, validasi data anggota, koordinasi logistik lokal,
                dan pelaporan dampak yang dapat diaudit.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-semibold">
                  KPI: Realisasi Program
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-800 text-xs font-semibold">
                  SOP: Pelaksanaan & Pelaporan
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-semibold">
                  Risiko: Eskalasi Cepat
                </span>
              </div>
            </div>

            <div className="flex-1 min-w-[280px]">
              <div className="grid md:grid-cols-3 gap-3">
                {[
                  { label: 'Input', desc: 'Data anggota, kebutuhan, isu lapangan', icon: Database },
                  { label: 'Eksekusi', desc: 'PMO kab/kota, SOP, koordinasi program', icon: Network },
                  { label: 'Output', desc: 'Dampak ekonomi & kepatuhan terukur', icon: TrendingUp }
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
            Catatan: List kab/kota dapat diisi lengkap per provinsi (dataset). UI ini sudah siap skala besar.
          </div>
        </motion.section>

        {/* City/Regency grid */}
        <section className="mt-8">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-5">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Daftar Kabupaten/Kota</h3>
              <p className="text-slate-600 mt-1">
                Provinsi: <span className="font-bold">{activeProvince}</span> • Menampilkan {filtered.length} item
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-700">
              Mode publik: nama disembunyikan
            </span>
          </div>

          <motion.div variants={listVariant} initial="hidden" animate="show" className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((x) => (
              <motion.div
                key={`${x.province}-${x.type}-${x.name}`}
                variants={itemVariant}
                whileHover={{ y: -4, scale: 1.01 }}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition overflow-hidden"
              >
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-slate-500">{x.type}</div>
                      <div className="text-lg font-bold text-slate-900">{x.name}</div>

                      <div className="mt-2 text-sm text-slate-700">
                        <span className="font-semibold">{x.coordinatorTitle}:</span>{' '}
                        <span className="font-bold text-emerald-700">{x.coordinatorName ? x.coordinatorName : '—'}</span>
                        {!x.coordinatorName ? <span className="text-slate-500"> (menunggu penetapan)</span> : null}
                      </div>
                    </div>

                    <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-100">
                      <Building2 className="w-5 h-5 text-emerald-700" />
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">{x.notes}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-100">
                      Provinsi: {x.province}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-100">
                      Status: Draft
                    </span>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Accordion title="Prioritas Program (ringkas)">
                    <ul className="space-y-2 text-sm text-slate-700">
                      {x.priorities.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="mt-2 w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                          <span>{p}</span>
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
              Tidak ada kabupaten/kota yang cocok dengan pencarian: <span className="font-bold">{q}</span>
            </div>
          ) : null}
        </section>

        {/* Governance Notes */}
        <section className="mt-12">
          <div className="rounded-3xl border border-emerald-100 bg-white shadow-sm p-7">
            <h4 className="text-xl font-bold text-slate-900">Standar Operasional Bakorda (ringkas)</h4>
            <p className="text-slate-600 mt-2 leading-relaxed">
              Minimal standar kab/kota agar “jalan”: <span className="font-bold text-slate-800">KPI</span>,{' '}
              <span className="font-bold text-slate-800">SOP eksekusi</span>,{' '}
              <span className="font-bold text-slate-800">dashboard data</span>,{' '}
              <span className="font-bold text-slate-800">mekanisme eskalasi risiko</span>, dan{' '}
              <span className="font-bold text-slate-800">audit ringkas periodik</span>.
            </p>

            <div className="mt-6 grid md:grid-cols-3 gap-4">
              {[
                {
                  title: 'Kepatuhan & Integritas',
                  desc: 'Verifikasi mitra, kontrol biaya, pedoman legal–etik, dan audit rutin.',
                  icon: ShieldCheck
                },
                {
                  title: 'Integrasi Digital',
                  desc: 'Portal kab/kota: anggota, program, pelaporan dampak, dan kontrol dokumen.',
                  icon: Network
                },
                {
                  title: 'Kinerja & Dampak',
                  desc: 'Rapat kinerja + review KPI + publikasi ringkas non-sensitif.',
                  icon: TrendingUp
                }
              ].map((c) => {
                const I = c.icon
                return (
                  <div key={c.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                      <div className="p-2 rounded-xl bg-white border border-slate-200">
                        <I className="w-5 h-5 text-slate-700" />
                      </div>
                      {c.title}
                    </div>
                    <p className="text-sm text-slate-700 mt-2 leading-relaxed">{c.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA — seragam */}
        <section className="mt-12 bg-gradient-to-r from-emerald-600 to-amber-600 rounded-3xl shadow-2xl p-10 text-center text-white">
          <TrendingUp className="w-14 h-14 mx-auto mb-4" />
          <h5 className="text-2xl md:text-3xl font-bold">Bakorda • Kabupaten/Kota</h5>
          <p className="text-lg text-emerald-50 mt-3 max-w-3xl mx-auto leading-relaxed">
            Berikutnya: isi data kab/kota lengkap per provinsi + mapping program + penetapan KPI + integrasi laporan lapangan.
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
