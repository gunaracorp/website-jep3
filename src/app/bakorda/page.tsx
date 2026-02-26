'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Landmark,
  MapPin,
  Search,
  ChevronDown,
  ChevronRight,
  Users,
  BarChart3,
  Layers,
  ShieldCheck,
  Network,
  TrendingUp,
  Building,
  Globe2,
  Zap,
  ArrowUpRight,
  ListFilter,
  Leaf,
  Wheat,
  Anchor
} from 'lucide-react'

/* =========================================================
   BAKORDA — BADAN KOORDINASI DAERAH
   Brand: JE-P3 / pppbisnis.com
   Palette: Hijau PPP (#16a34a, #15803d, #166534)
            Emas/Amber (#d97706, #f59e0b)
            Background gelap (#050d07, #0a1a0e, #0f2417)
            Text: hijau muda, putih, slate
   ========================================================= */

type Region = 'Sumatera' | 'Jawa' | 'Bali-Nusra' | 'Kalimantan' | 'Sulawesi' | 'Maluku' | 'Papua'
type DaerahType = 'Kabupaten' | 'Kota'

type Daerah = {
  name: string
  type: DaerahType
  coordinatorName: string
  status: 'Draft' | 'Aktif' | 'Proses'
  focus: string[]
}

type ProvinceData = {
  name: string
  code: string
  region: Region
  kabCount: number
  kotaCount: number
  notes: string
  keyDaerah: Daerah[]
}

/* ---- Region meta ---- */
const REGIONS: { key: Region; label: string; tagline: string; accent: string; glow: string }[] = [
  { key: 'Sumatera',    label: 'Sumatera',    tagline: 'Koridor Barat · Pangan & Logistik',  accent: 'text-emerald-400', glow: 'from-emerald-900/20' },
  { key: 'Jawa',        label: 'Jawa',        tagline: 'Pusat Pasar · Industri & Digital',   accent: 'text-green-400',   glow: 'from-green-900/25'   },
  { key: 'Bali-Nusra',  label: 'Bali–Nusra',  tagline: 'Jasa Premium · Wisata & Agro',       accent: 'text-amber-400',   glow: 'from-amber-900/20'   },
  { key: 'Kalimantan',  label: 'Kalimantan',  tagline: 'Hilirisasi · Hub & ESG',             accent: 'text-teal-400',    glow: 'from-teal-900/20'    },
  { key: 'Sulawesi',    label: 'Sulawesi',    tagline: 'Komoditas · Perikanan & Ekspor',     accent: 'text-lime-400',    glow: 'from-lime-900/20'    },
  { key: 'Maluku',      label: 'Maluku',      tagline: 'Maritim · Kepulauan & Rantai Pasok', accent: 'text-cyan-400',    glow: 'from-cyan-900/20'    },
  { key: 'Papua',       label: 'Papua',       tagline: 'Inklusif · Konektivitas & Pangan',   accent: 'text-yellow-400',  glow: 'from-yellow-900/15'  }
]

/* =========================================================
   DATA PROVINCES (38 provinsi)
   ========================================================= */
const PROVINCES: ProvinceData[] = [
  // ── SUMATERA ──────────────────────────────────────────
  {
    name: 'Aceh', code: 'ID-AC', region: 'Sumatera', kabCount: 18, kotaCount: 5,
    notes: 'Penguatan distribusi komoditas pesisir barat; fokus UMKM & agro halal.',
    keyDaerah: [
      { name: 'Banda Aceh', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Jasa', 'Digitalisasi'] },
      { name: 'Aceh Besar', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Logistik', 'UMKM'] },
      { name: 'Lhokseumawe', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Trading', 'Kemitraan'] }
    ]
  },
  {
    name: 'Sumatera Utara', code: 'ID-SU', region: 'Sumatera', kabCount: 25, kotaCount: 8,
    notes: 'Node pelabuhan Medan; hub distribusi & perdagangan regional Sumatera.',
    keyDaerah: [
      { name: 'Medan', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Deli Serdang', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Industri', 'Logistik', 'Pangan'] },
      { name: 'Pematangsiantar', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['UMKM', 'Pangan', 'Trading'] }
    ]
  },
  {
    name: 'Sumatera Barat', code: 'ID-SB', region: 'Sumatera', kabCount: 12, kotaCount: 7,
    notes: 'Agro premium & koperasi; integrasi ke pasar nasional.',
    keyDaerah: [
      { name: 'Padang', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Jasa', 'Digitalisasi'] },
      { name: 'Bukittinggi', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['UMKM', 'Koperasi', 'Branding'] },
      { name: 'Agam', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Agro', 'UMKM'] }
    ]
  },
  {
    name: 'Riau', code: 'ID-RI', region: 'Sumatera', kabCount: 10, kotaCount: 2,
    notes: 'Koridor industri & komoditas; perkuat rantai pasok lintas selat.',
    keyDaerah: [
      { name: 'Pekanbaru', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Jasa', 'Logistik'] },
      { name: 'Dumai', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Trading', 'ESG'] },
      { name: 'Kampar', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'UMKM', 'Kemitraan'] }
    ]
  },
  {
    name: 'Kepulauan Riau', code: 'ID-KR', region: 'Sumatera', kabCount: 5, kotaCount: 2,
    notes: 'Hub maritim internasional; integrasi perdagangan lintas batas.',
    keyDaerah: [
      { name: 'Batam', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading Int\'l', 'Jasa', 'Logistik'] },
      { name: 'Tanjungpinang', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Jasa', 'UMKM', 'Kemitraan'] },
      { name: 'Bintan', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Logistik Maritim', 'ESG', 'Trading'] }
    ]
  },
  {
    name: 'Jambi', code: 'ID-JA', region: 'Sumatera', kabCount: 9, kotaCount: 2,
    notes: 'Penguatan komoditas dan akses pasar nasional.',
    keyDaerah: [
      { name: 'Jambi', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Jasa', 'Digitalisasi'] },
      { name: 'Batanghari', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Agro', 'Logistik'] },
      { name: 'Muaro Jambi', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['UMKM', 'Koperasi', 'Pangan'] }
    ]
  },
  {
    name: 'Sumatera Selatan', code: 'ID-SS', region: 'Sumatera', kabCount: 13, kotaCount: 4,
    notes: 'Orkestrasi koridor distribusi; hub gudang selatan Sumatera.',
    keyDaerah: [
      { name: 'Palembang', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Banyuasin', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Logistik', 'ESG'] },
      { name: 'Prabumulih', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Industri', 'UMKM', 'Trading'] }
    ]
  },
  {
    name: 'Kepulauan Bangka Belitung', code: 'ID-BB', region: 'Sumatera', kabCount: 5, kotaCount: 2,
    notes: 'Konektivitas kepulauan; supply chain maritim.',
    keyDaerah: [
      { name: 'Pangkalpinang', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Jasa', 'UMKM'] },
      { name: 'Bangka', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'ESG', 'Pangan'] },
      { name: 'Belitung', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pariwisata', 'UMKM', 'Agro'] }
    ]
  },
  {
    name: 'Bengkulu', code: 'ID-BE', region: 'Sumatera', kabCount: 9, kotaCount: 1,
    notes: 'Pemberdayaan ekonomi daerah; akselerasi akses pasar.',
    keyDaerah: [
      { name: 'Bengkulu', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Jasa', 'Koperasi'] },
      { name: 'Seluma', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'UMKM', 'Agro'] },
      { name: 'Rejang Lebong', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Digitalisasi', 'UMKM'] }
    ]
  },
  {
    name: 'Lampung', code: 'ID-LA', region: 'Sumatera', kabCount: 13, kotaCount: 2,
    notes: 'Gerbang Sumatera–Jawa; pusat distribusi & ketahanan pangan.',
    keyDaerah: [
      { name: 'Bandar Lampung', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Lampung Selatan', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Logistik', 'Koperasi'] },
      { name: 'Metro', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['UMKM', 'Digitalisasi', 'Pelatihan'] }
    ]
  },
  // ── JAWA ──────────────────────────────────────────────
  {
    name: 'DKI Jakarta', code: 'ID-JK', region: 'Jawa', kabCount: 1, kotaCount: 5,
    notes: 'Episentrum pasar, pembiayaan & diplomasi bisnis nasional.',
    keyDaerah: [
      { name: 'Jakarta Pusat', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Kemitraan', 'Trading', 'Jasa'] },
      { name: 'Jakarta Utara', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Trading', 'Maritim'] },
      { name: 'Jakarta Selatan', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Digitalisasi', 'Jasa', 'Keuangan'] }
    ]
  },
  {
    name: 'Banten', code: 'ID-BT', region: 'Jawa', kabCount: 4, kotaCount: 4,
    notes: 'Gerbang barat Jawa; konektivitas industri & logistik pelabuhan.',
    keyDaerah: [
      { name: 'Tangerang', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Industri', 'Logistik', 'Trading'] },
      { name: 'Cilegon', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Industri', 'Logistik', 'ESG'] },
      { name: 'Serang', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Jasa', 'UMKM', 'Digitalisasi'] }
    ]
  },
  {
    name: 'Jawa Barat', code: 'ID-JB', region: 'Jawa', kabCount: 18, kotaCount: 9,
    notes: 'Skala UMKM terbesar; penguatan supply–digital–marketplace.',
    keyDaerah: [
      { name: 'Bandung', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Digitalisasi', 'UMKM', 'Branding'] },
      { name: 'Bekasi', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Industri', 'Logistik', 'Trading'] },
      { name: 'Bogor', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'UMKM', 'Agro'] }
    ]
  },
  {
    name: 'Jawa Tengah', code: 'ID-JT', region: 'Jawa', kabCount: 29, kotaCount: 6,
    notes: 'Eksekusi program hulu–hilir; klaster produksi UMKM terkuat.',
    keyDaerah: [
      { name: 'Semarang', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Solo', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['UMKM', 'Branding', 'Koperasi'] },
      { name: 'Demak', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Logistik', 'Kemitraan'] }
    ]
  },
  {
    name: 'DI Yogyakarta', code: 'ID-YO', region: 'Jawa', kabCount: 4, kotaCount: 1,
    notes: 'Pusat inovasi & talenta; edukasi dan branding produk nasional.',
    keyDaerah: [
      { name: 'Yogyakarta', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Pelatihan', 'Digitalisasi', 'Branding'] },
      { name: 'Sleman', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['UMKM', 'Inovasi', 'Kemitraan'] },
      { name: 'Bantul', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Agro', 'UMKM', 'Pangan'] }
    ]
  },
  {
    name: 'Jawa Timur', code: 'ID-JI', region: 'Jawa', kabCount: 29, kotaCount: 9,
    notes: 'Hub perdagangan timur; konektivitas pelabuhan & supply chain.',
    keyDaerah: [
      { name: 'Surabaya', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Malang', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['UMKM', 'Agro', 'Branding'] },
      { name: 'Sidoarjo', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Industri', 'Logistik', 'UMKM'] }
    ]
  },
  // ── BALI–NUSRA ────────────────────────────────────────
  {
    name: 'Bali', code: 'ID-BA', region: 'Bali-Nusra', kabCount: 8, kotaCount: 1,
    notes: 'Pusat event global; jasa & pariwisata bisnis premium.',
    keyDaerah: [
      { name: 'Denpasar', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Jasa', 'Trading', 'Event'] },
      { name: 'Badung', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pariwisata', 'Branding', 'Kemitraan'] },
      { name: 'Gianyar', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Agro', 'UMKM', 'Jasa'] }
    ]
  },
  {
    name: 'Nusa Tenggara Barat', code: 'ID-NB', region: 'Bali-Nusra', kabCount: 8, kotaCount: 2,
    notes: 'Agro, pariwisata, dan penguatan UMKM berbasis komunitas.',
    keyDaerah: [
      { name: 'Mataram', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Jasa', 'UMKM'] },
      { name: 'Lombok Tengah', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Agro', 'Pariwisata'] },
      { name: 'Sumbawa', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Pangan', 'UMKM'] }
    ]
  },
  {
    name: 'Nusa Tenggara Timur', code: 'ID-NT', region: 'Bali-Nusra', kabCount: 21, kotaCount: 1,
    notes: 'Konektivitas kepulauan; penguatan distribusi dan offtaker.',
    keyDaerah: [
      { name: 'Kupang', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Ende', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Kemitraan', 'UMKM'] },
      { name: 'Flores Timur', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Agro', 'Logistik', 'ESG'] }
    ]
  },
  // ── KALIMANTAN ────────────────────────────────────────
  {
    name: 'Kalimantan Barat', code: 'ID-KB', region: 'Kalimantan', kabCount: 12, kotaCount: 2,
    notes: 'Koridor perbatasan; perdagangan dan logistik lintas wilayah.',
    keyDaerah: [
      { name: 'Pontianak', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Singkawang', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['UMKM', 'Trading', 'Kemitraan'] },
      { name: 'Ketapang', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'ESG', 'Pangan'] }
    ]
  },
  {
    name: 'Kalimantan Tengah', code: 'ID-KT', region: 'Kalimantan', kabCount: 13, kotaCount: 1,
    notes: 'Supply chain dan ekonomi inklusif pedalaman.',
    keyDaerah: [
      { name: 'Palangka Raya', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Jasa', 'ESG'] },
      { name: 'Kotawaringin Barat', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Logistik', 'UMKM'] },
      { name: 'Kapuas', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Kemitraan', 'Agro'] }
    ]
  },
  {
    name: 'Kalimantan Selatan', code: 'ID-KS', region: 'Kalimantan', kabCount: 11, kotaCount: 2,
    notes: 'Hub distribusi; integrasi transport–gudang kawasan selatan.',
    keyDaerah: [
      { name: 'Banjarmasin', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Banjarbaru', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Digitalisasi', 'UMKM', 'Trading'] },
      { name: 'Banjar', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Koperasi', 'Logistik'] }
    ]
  },
  {
    name: 'Kalimantan Timur', code: 'ID-KI', region: 'Kalimantan', kabCount: 7, kotaCount: 3,
    notes: 'Hilirisasi & konektivitas IKN; standar ESG dan investasi.',
    keyDaerah: [
      { name: 'Samarinda', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Hilirisasi'] },
      { name: 'Balikpapan', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'ESG', 'Jasa'] },
      { name: 'Kutai Kartanegara', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Hilirisasi', 'Pangan', 'Kemitraan'] }
    ]
  },
  {
    name: 'Kalimantan Utara', code: 'ID-KU', region: 'Kalimantan', kabCount: 4, kotaCount: 1,
    notes: 'Perbatasan & maritim; konektivitas rantai pasok utara.',
    keyDaerah: [
      { name: 'Tarakan', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Trading', 'Perikanan'] },
      { name: 'Nunukan', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Perbatasan', 'Logistik', 'Pangan'] },
      { name: 'Malinau', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['ESG', 'Kemitraan', 'UMKM'] }
    ]
  },
  // ── SULAWESI ──────────────────────────────────────────
  {
    name: 'Sulawesi Utara', code: 'ID-SA', region: 'Sulawesi', kabCount: 11, kotaCount: 4,
    notes: 'Perikanan & ekspor; konektivitas maritim Asia Pasifik.',
    keyDaerah: [
      { name: 'Manado', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading Ekspor', 'Jasa', 'Perikanan'] },
      { name: 'Bitung', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Perikanan', 'Trading'] },
      { name: 'Minahasa', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Agro', 'UMKM', 'Kemitraan'] }
    ]
  },
  {
    name: 'Gorontalo', code: 'ID-GO', region: 'Sulawesi', kabCount: 5, kotaCount: 1,
    notes: 'Penguatan komoditas unggulan & rantai pasok antarpulau.',
    keyDaerah: [
      { name: 'Gorontalo', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Pangan', 'Jasa'] },
      { name: 'Gorontalo (Kab)', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Logistik', 'UMKM'] },
      { name: 'Bone Bolango', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Agro', 'Pelatihan', 'Koperasi'] }
    ]
  },
  {
    name: 'Sulawesi Tengah', code: 'ID-ST', region: 'Sulawesi', kabCount: 12, kotaCount: 1,
    notes: 'Konektivitas antarpulau; klaster produksi & komoditas.',
    keyDaerah: [
      { name: 'Palu', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Donggala', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'ESG', 'Logistik'] },
      { name: 'Morowali', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Hilirisasi', 'ESG', 'Kemitraan'] }
    ]
  },
  {
    name: 'Sulawesi Barat', code: 'ID-SR', region: 'Sulawesi', kabCount: 6, kotaCount: 0,
    notes: 'Penguatan distribusi dan UMKM berbasis komunitas pesisir.',
    keyDaerah: [
      { name: 'Mamuju', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Logistik', 'UMKM'] },
      { name: 'Polewali Mandar', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Agro', 'Koperasi', 'Pangan'] },
      { name: 'Majene', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Perikanan', 'UMKM', 'Digitalisasi'] }
    ]
  },
  {
    name: 'Sulawesi Selatan', code: 'ID-SN', region: 'Sulawesi', kabCount: 21, kotaCount: 3,
    notes: 'Hub Makassar; pusat logistik & trading kawasan Indonesia Timur.',
    keyDaerah: [
      { name: 'Makassar', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Gowa', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'UMKM', 'Kemitraan'] },
      { name: 'Palopo', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Jasa', 'Digitalisasi'] }
    ]
  },
  {
    name: 'Sulawesi Tenggara', code: 'ID-SG', region: 'Sulawesi', kabCount: 15, kotaCount: 2,
    notes: 'Penguatan komoditas dan koneksi pasar antarpulau.',
    keyDaerah: [
      { name: 'Kendari', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik', 'Jasa'] },
      { name: 'Bau-Bau', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Perikanan', 'UMKM', 'Trading'] },
      { name: 'Konawe', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Kemitraan', 'ESG'] }
    ]
  },
  // ── MALUKU ────────────────────────────────────────────
  {
    name: 'Maluku', code: 'ID-MA', region: 'Maluku', kabCount: 9, kotaCount: 2,
    notes: 'Fokus supply chain maritim, perikanan, dan pangan kepulauan.',
    keyDaerah: [
      { name: 'Ambon', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Perikanan', 'Jasa'] },
      { name: 'Maluku Tengah', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Logistik', 'UMKM'] },
      { name: 'Tual', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Perikanan', 'ESG', 'Logistik Maritim'] }
    ]
  },
  {
    name: 'Maluku Utara', code: 'ID-MU', region: 'Maluku', kabCount: 8, kotaCount: 2,
    notes: 'Konektivitas pelabuhan; penguatan rantai pasok kepulauan.',
    keyDaerah: [
      { name: 'Ternate', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Perikanan', 'Logistik'] },
      { name: 'Tidore Kepulauan', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['UMKM', 'Kemitraan', 'Pangan'] },
      { name: 'Halmahera Utara', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['ESG', 'Logistik', 'Trading'] }
    ]
  },
  // ── PAPUA ─────────────────────────────────────────────
  {
    name: 'Papua', code: 'ID-PA', region: 'Papua', kabCount: 28, kotaCount: 1,
    notes: 'Konektivitas dan ekonomi inklusif; integrasi data lapangan.',
    keyDaerah: [
      { name: 'Jayapura', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Jasa', 'Kemitraan'] },
      { name: 'Biak Numfor', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Perikanan', 'Logistik', 'Pangan'] },
      { name: 'Merauke', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Agro', 'ESG'] }
    ]
  },
  {
    name: 'Papua Barat', code: 'ID-PB', region: 'Papua', kabCount: 10, kotaCount: 1,
    notes: 'Maritim & perdagangan; penguatan supply chain wilayah barat.',
    keyDaerah: [
      { name: 'Manokwari', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Pangan', 'UMKM'] },
      { name: 'Sorong', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Maritim', 'ESG'] },
      { name: 'Fak-Fak', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Perikanan', 'Pangan', 'Kemitraan'] }
    ]
  },
  {
    name: 'Papua Selatan', code: 'ID-PS', region: 'Papua', kabCount: 4, kotaCount: 0,
    notes: 'Ketahanan pangan & konektivitas; orkestrasi program hulu–hilir.',
    keyDaerah: [
      { name: 'Merauke', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Agro', 'Logistik'] },
      { name: 'Boven Digoel', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['ESG', 'UMKM', 'Kemitraan'] },
      { name: 'Asmat', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Inklusif', 'Pelatihan'] }
    ]
  },
  {
    name: 'Papua Tengah', code: 'ID-PT', region: 'Papua', kabCount: 8, kotaCount: 0,
    notes: 'Akselerasi supply chain dan akses layanan ekonomi inklusif.',
    keyDaerah: [
      { name: 'Nabire', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Pangan', 'Digitalisasi'] },
      { name: 'Mimika', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Hilirisasi', 'ESG', 'Kemitraan'] },
      { name: 'Paniai', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Inklusif', 'UMKM'] }
    ]
  },
  {
    name: 'Papua Pegunungan', code: 'ID-PP', region: 'Papua', kabCount: 8, kotaCount: 0,
    notes: 'Aksesibilitas & ekonomi inklusif; penguatan konektivitas udara.',
    keyDaerah: [
      { name: 'Jayawijaya', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Pangan', 'Inklusif'] },
      { name: 'Puncak Jaya', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Pangan', 'Koperasi', 'Pelatihan'] },
      { name: 'Pegunungan Bintang', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['ESG', 'Inklusif', 'Pangan'] }
    ]
  },
  {
    name: 'Papua Barat Daya', code: 'ID-PD', region: 'Papua', kabCount: 5, kotaCount: 1,
    notes: 'Maritim dan hub perdagangan; integrasi supply chain kawasan.',
    keyDaerah: [
      { name: 'Sorong', type: 'Kota', coordinatorName: '', status: 'Draft', focus: ['Trading', 'Logistik Maritim', 'Jasa'] },
      { name: 'Raja Ampat', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['ESG', 'Pariwisata', 'Kemitraan'] },
      { name: 'Sorong (Kab)', type: 'Kabupaten', coordinatorName: '', status: 'Draft', focus: ['Logistik', 'Pangan', 'UMKM'] }
    ]
  }
]

/* =========================================================
   MOTION VARIANTS
   ========================================================= */
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.055 } } }
const fadeUp  = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: 'easeOut' } } }

/* =========================================================
   PROVINCE CARD
   ========================================================= */
function ProvinceCard({ p }: { p: ProvinceData }) {
  const [open, setOpen] = useState(false)
  const total = p.kabCount + p.kotaCount
  const pct   = total > 0 ? Math.round((p.kabCount / total) * 100) : 0

  return (
    <motion.div
      variants={fadeUp}
      className="group rounded-2xl border border-green-900/40 bg-gradient-to-b from-[#0b1f10] to-[#071209] overflow-hidden hover:border-green-700/60 hover:shadow-[0_0_24px_rgba(22,163,74,0.12)] transition-all duration-300"
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-green-900/60 text-green-400 border border-green-700/40 tracking-wider">
                {p.code}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-950/60 text-amber-400 border border-amber-800/40">
                {p.region}
              </span>
            </div>
            <h3 className="font-extrabold text-[17px] text-white leading-tight tracking-tight">{p.name}</h3>
          </div>
          {/* Total count */}
          <div className="shrink-0 text-right pt-1">
            <div className="text-2xl font-black text-green-400 tabular-nums leading-none">{total}</div>
            <div className="text-[11px] text-green-800 font-bold mt-0.5">Daerah</div>
          </div>
        </div>

        {/* Notes */}
        <p className="text-[13px] text-green-200/50 mt-3 leading-relaxed">{p.notes}</p>

        {/* Kab/Kota bar */}
        <div className="mt-4 space-y-1.5">
          <div className="flex justify-between text-[11px] font-bold text-green-800">
            <span>Kab <span className="text-green-600">{p.kabCount}</span></span>
            <span>Kota <span className="text-green-600">{p.kotaCount}</span></span>
          </div>
          <div className="h-1.5 bg-green-950/80 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-green-600 to-green-400"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[11px] font-bold text-amber-500/80">Menunggu SK</span>
          </div>
          <button
            onClick={() => setOpen(v => !v)}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-green-600 hover:text-green-400 transition-colors"
          >
            {open ? 'Tutup' : 'Daerah Kunci'}
            <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Expandable daerah */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="border-t border-green-900/40 px-5 pb-5 pt-4 space-y-2">
              <p className="text-[10px] font-extrabold text-green-800 uppercase tracking-widest mb-3">
                3 Daerah Kunci
              </p>
              {p.keyDaerah.map(d => (
                <div key={d.name} className="rounded-xl bg-green-950/30 border border-green-900/40 p-3">
                  <div className="flex items-center gap-2">
                    <div className={`p-1 rounded-lg ${d.type === 'Kota' ? 'bg-amber-950/60' : 'bg-green-950/60'}`}>
                      {d.type === 'Kota'
                        ? <Landmark className="w-3 h-3 text-amber-500" />
                        : <Building className="w-3 h-3 text-green-600" />}
                    </div>
                    <span className="font-bold text-[13px] text-white/80">{d.name}</span>
                    <span className={`ml-auto text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${
                      d.type === 'Kota'
                        ? 'bg-amber-950/50 text-amber-500 border-amber-900/50'
                        : 'bg-green-950/50 text-green-600 border-green-900/50'
                    }`}>{d.type}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {d.focus.map(f => (
                      <span key={f} className="text-[10px] px-2 py-0.5 rounded-full bg-green-900/30 text-green-600 border border-green-900/40 font-semibold">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              <p className="text-[10px] text-green-900 pt-1">* Daftar lengkap {total} daerah di mode operasional.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* =========================================================
   PAGE
   ========================================================= */
export default function BakordaPage() {
  const [activeRegion, setActiveRegion] = useState<Region>('Jawa')
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    const base  = PROVINCES.filter(p => p.region === activeRegion)
    const query = q.trim().toLowerCase()
    if (!query) return base
    return base.filter(p => {
      const blob = [p.name, p.code, p.notes, ...p.keyDaerah.flatMap(d => [d.name, ...d.focus])].join(' ').toLowerCase()
      return blob.includes(query)
    })
  }, [activeRegion, q])

  const totalDaerah = PROVINCES.reduce((acc, p) => acc + p.kabCount + p.kotaCount, 0)
  const activeR     = REGIONS.find(r => r.key === activeRegion)!
  const activeProv  = PROVINCES.filter(p => p.region === activeRegion)
  const activeDaerah = activeProv.reduce((a, p) => a + p.kabCount + p.kotaCount, 0)

  return (
    <main
      className="min-h-screen text-white"
      style={{ background: 'radial-gradient(ellipse at 20% 0%, #061a0c 0%, #050d07 60%, #040a06 100%)' }}
    >
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-green-900/40">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 left-1/3 w-[700px] h-[400px] rounded-full bg-green-600/6 blur-[140px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[300px] rounded-full bg-amber-600/4 blur-[100px]" />
          {/* Dot grid */}
          <div className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: 'radial-gradient(circle, #16a34a 1px, transparent 1px)',
              backgroundSize: '32px 32px'
            }}
          />
        </div>

        <div className="container mx-auto px-4 py-16 relative">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-green-800 mb-8">
            <span className="hover:text-green-600 cursor-pointer transition-colors">JE-P3</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-green-600 cursor-pointer transition-colors">Bakornas</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-green-600 cursor-pointer transition-colors">Bakorwil</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-green-500 font-extrabold">Bakorda</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end gap-10">
            <div className="flex-1">
              {/* Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-900/40 border border-green-700/40 text-green-400 text-xs font-extrabold mb-5">
                <Leaf className="w-3.5 h-3.5" />
                Desa Digital Go Global · Tingkat Daerah
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
                <span className="text-white">BAKOR</span>
                <span style={{
                  background: 'linear-gradient(135deg, #4ade80 0%, #16a34a 40%, #f59e0b 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>DA</span>
              </h1>
              <p className="text-green-400/80 text-lg font-bold mt-2">
                Badan Koordinasi Daerah · Kabupaten &amp; Kota Indonesia
              </p>
              <p className="text-green-200/40 mt-3 max-w-2xl leading-relaxed text-sm">
                Lapisan terdepan orkestrasi JE-P3 — koordinasi data, program, logistik, dan kemitraan
                di <span className="text-green-400 font-bold">514 kabupaten/kota</span> menuju{' '}
                <span className="text-amber-400 font-bold">83.763 Desa Digital Go Global</span>.
              </p>

              {/* Badges */}
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  { icon: Globe2, label: '38 Provinsi', col: 'text-green-400 bg-green-900/40 border-green-800/40' },
                  { icon: MapPin, label: `≈514 Kab/Kota`, col: 'text-green-400 bg-green-900/40 border-green-800/40' },
                  { icon: Wheat, label: '83.763 Desa', col: 'text-amber-400 bg-amber-900/30 border-amber-800/30' },
                  { icon: Network, label: 'Orkestrasi Lintas Daerah', col: 'text-green-300 bg-green-900/30 border-green-800/30' },
                ].map(({ icon: Icon, label, col }) => (
                  <span key={label} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-extrabold ${col}`}>
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats block */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 lg:w-52">
              {[
                { label: 'Provinsi', value: '38',    icon: Globe2 },
                { label: 'Kab/Kota', value: '≈514',  icon: MapPin },
                { label: 'Wilayah',  value: '7',     icon: Layers },
                { label: 'Desa',     value: '83.763', icon: Leaf }
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-2xl bg-green-950/40 border border-green-900/40 p-4 text-center">
                  <Icon className="w-4 h-4 text-green-600 mx-auto mb-2" />
                  <div className="text-xl font-black text-white leading-none">{value}</div>
                  <div className="text-[10px] font-extrabold text-green-700 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STICKY NAV ───────────────────────────────────── */}
      <div className="sticky top-0 z-30 border-b border-green-900/40"
        style={{ background: 'rgba(5,13,7,0.92)', backdropFilter: 'blur(16px)' }}
      >
        <div className="container mx-auto px-4 py-3 flex flex-wrap items-center gap-2">
          {/* Region tabs */}
          {REGIONS.map(r => {
            const active = r.key === activeRegion
            return (
              <button
                key={r.key}
                onClick={() => setActiveRegion(r.key)}
                className={[
                  'px-4 py-2 rounded-xl text-xs font-extrabold transition-all duration-200 border',
                  active
                    ? 'bg-green-800/80 border-green-600/60 text-white shadow-[0_0_12px_rgba(22,163,74,0.25)]'
                    : 'bg-transparent border-green-900/40 text-green-800 hover:border-green-800/60 hover:text-green-600'
                ].join(' ')}
              >
                {r.label}
              </button>
            )
          })}

          {/* Search */}
          <div className="flex-1 min-w-[220px] relative">
            <Search className="w-4 h-4 text-green-800 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Cari provinsi atau daerah…"
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-green-900/50 bg-green-950/40 text-sm focus:outline-none focus:border-green-700/60 text-green-200 placeholder-green-900 transition-colors"
            />
          </div>

          {/* Status */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-950/40 border border-amber-900/40">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[11px] font-extrabold text-amber-600">Koordinator: Menunggu SK</span>
          </div>
        </div>
      </div>

      {/* ── BODY ─────────────────────────────────────────── */}
      <div className="container mx-auto px-4 py-10 space-y-10">

        {/* ── Active Region Banner ── */}
        <motion.section
          key={`banner-${activeRegion}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
          className={`rounded-3xl border border-green-900/40 bg-gradient-to-br ${activeR.glow} via-[#071209]/80 to-[#050d07] p-7 md:p-8`}
        >
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold px-3 py-1 rounded-full bg-green-900/50 border border-green-700/40 text-green-400 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Bakorda Aktif · {activeRegion}
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                Wilayah {activeRegion}
              </h2>
              <p className="text-green-200/50 mt-2 leading-relaxed max-w-2xl text-sm">
                {activeR.tagline} — Mengkoordinasi{' '}
                <span className="text-green-400 font-bold">{activeProv.length} provinsi</span> dan{' '}
                <span className="text-amber-400 font-bold">{activeDaerah} kabupaten/kota</span> menuju ekosistem desa digital.
              </p>
            </div>

            {/* Flow */}
            <div className="grid sm:grid-cols-3 gap-3 min-w-[300px]">
              {[
                { label: 'Input Daerah', desc: 'Data & kebutuhan kab/kota', icon: BarChart3 },
                { label: 'Koordinasi', desc: 'SOP · KPI · PMO · Risiko', icon: Network },
                { label: 'Dampak Lokal', desc: 'Ekonomi desa digital', icon: TrendingUp }
              ].map(({ label, desc, icon: Icon }) => (
                <div key={label} className="rounded-2xl bg-green-900/20 border border-green-900/40 p-4">
                  <div className="p-2 w-fit rounded-xl bg-green-900/40 border border-green-800/40 mb-2">
                    <Icon className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="font-extrabold text-sm text-white/80">{label}</div>
                  <div className="text-[11px] text-green-800 mt-0.5">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* ── Province Grid ── */}
        <section>
          <div className="flex items-end justify-between gap-4 flex-wrap mb-6">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight">
                Provinsi di Wilayah{' '}
                <span className="text-green-400">{activeRegion}</span>
              </h3>
              <p className="text-green-800 mt-1 text-sm">
                Tampil {filtered.length} provinsi · klik "Daerah Kunci" untuk detail kab/kota
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-extrabold px-3 py-1.5 rounded-full bg-green-900/40 text-green-500 border border-green-800/40">
                {filtered.length} Provinsi
              </span>
              <span className="text-[11px] font-extrabold px-3 py-1.5 rounded-full bg-amber-950/40 text-amber-600 border border-amber-900/40">
                {filtered.reduce((a, p) => a + p.kabCount + p.kotaCount, 0)} Daerah
              </span>
            </div>
          </div>

          <motion.div
            key={`${activeRegion}-${q}`}
            variants={stagger}
            initial="hidden"
            animate="show"
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {filtered.map(p => (
              <ProvinceCard key={p.code} p={p} />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="mt-6 rounded-2xl border border-green-900/40 bg-green-950/20 p-8 text-center">
              <Search className="w-8 h-8 text-green-900 mx-auto mb-3" />
              <p className="text-green-800 text-sm">Tidak ada hasil untuk <span className="text-green-600 font-bold">"{q}"</span></p>
            </div>
          )}
        </section>

        {/* ── Governance ── */}
        <section className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: ShieldCheck, title: 'Kepatuhan & Integritas',
              desc: 'Setiap koordinator daerah wajib mengikuti pedoman legal-etik, kontrol biaya, verifikasi mitra, dan audit periodik dua arah.',
              c: 'text-green-400 bg-green-900/30 border-green-800/40'
            },
            {
              icon: Zap, title: 'Eksekusi Cepat',
              desc: 'SOP eskalasi risiko T+24 jam. Dashboard real-time monitoring program harian, mingguan, dan bulanan per kab/kota JE-P3.',
              c: 'text-amber-400 bg-amber-900/20 border-amber-800/30'
            },
            {
              icon: Users, title: 'Dampak Desa Digital',
              desc: 'Target terukur: volume perdagangan, jumlah UMKM aktif, serapan logistik, dan inklusi ekonomi per daerah menuju 195 negara.',
              c: 'text-green-300 bg-green-900/25 border-green-800/35'
            }
          ].map(({ icon: Icon, title, desc, c }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className={`rounded-2xl border p-6 ${c.split(' ').slice(1).join(' ')}`}
            >
              <div className="w-10 h-10 rounded-xl bg-green-950/60 border border-green-900/50 flex items-center justify-center mb-4">
                <Icon className={`w-5 h-5 ${c.split(' ')[0]}`} />
              </div>
              <h4 className="font-extrabold text-white text-base">{title}</h4>
              <p className="text-green-200/40 text-sm mt-2 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </section>

        {/* ── CTA ── */}
        <section className="relative rounded-3xl overflow-hidden border border-green-900/50">
          {/* BG */}
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, #050d07 0%, #071a0b 50%, #050d07 100%)' }}
          />
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-1/3 w-80 h-80 rounded-full bg-green-600/8 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-60 h-60 rounded-full bg-amber-600/6 blur-3xl" />
            <div className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage: 'radial-gradient(circle, #16a34a 1px, transparent 1px)',
                backgroundSize: '28px 28px'
              }}
            />
          </div>

          <div className="relative p-10 md:p-14 text-center">
            {/* Hierarchy chip */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-900/40 border border-green-800/40 text-xs font-extrabold text-green-400 mb-6">
              <Layers className="w-3.5 h-3.5" />
              Bakornas → Bakorwil → Bakorda → Desa Digital
            </div>

            <h5 className="text-3xl md:text-5xl font-black tracking-tighter">
              Bakorda Siap{' '}
              <span style={{
                background: 'linear-gradient(135deg, #4ade80, #16a34a 50%, #f59e0b)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Diaktifkan
              </span>
            </h5>
            <p className="text-green-200/40 mt-4 max-w-2xl mx-auto leading-relaxed text-sm">
              Pengisian nama koordinator, penetapan KPI daerah, mapping program per kab/kota,
              dan integrasi data lapangan — semua untuk mempercepat{' '}
              <span className="text-amber-400 font-bold">83.763 Desa Digital Go Global</span>.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://www.pppbisnis.com/"
                target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-extrabold text-sm transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(22,163,74,0.35)]"
                style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)' }}
              >
                Situs Utama JE-P3 <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="/bakorwil"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-green-900/40 border border-green-700/40 text-green-400 font-extrabold text-sm hover:bg-green-900/60 hover:border-green-600/60 transition-all duration-200"
              >
                Lihat Bakorwil <ChevronRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-8 py-4 rounded-full bg-transparent border border-green-900/40 text-green-800 font-extrabold text-sm hover:text-green-600 hover:border-green-800/60 transition-all duration-200"
              >
                Ke Atas
              </button>
            </div>

            <p className="mt-6 text-[11px] text-green-900">
              * Nama koordinator dikosongkan sampai penetapan resmi (SK). Status: Draft Struktur Bakorda JE-P3.
            </p>
          </div>
        </section>

      </div>
    </main>
  )
}
