'use client'

import { motion } from 'framer-motion'
import {
  Truck,
  Package,
  DollarSign,
  Users,
  MapPin,
  Smartphone,
  Building,
  Calculator,
  TrendingUp,
  Award,
  Store,
  CreditCard,
  Warehouse,
  Plane,
  Leaf,
  GraduationCap,
  HeartPulse,
  PiggyBank,
  Vote,
  LeafyGreen,
  ShoppingBag,
  BookOpen,
  UserPlus,
  Briefcase,
  BarChart3,
  Star,
  Download,
  ArrowRight,
  CheckCircle2,
  Globe,
  Clock,
  Target,
  Shield,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4 },
}

// Data
const statsData = [
  {
    icon: MapPin,
    value: '38',
    suffix: ' Provinsi',
    label: 'Jangkauan Nasional',
    color: 'emerald',
  },
  {
    icon: Truck,
    value: '7',
    suffix: ' Ekspedisi',
    label: 'Partner Resmi',
    color: 'amber',
  },
  {
    icon: DollarSign,
    value: 'Rp100-300K',
    suffix: '/hari',
    label: 'Potensi Pendapatan',
    color: 'emerald',
  },
  {
    icon: Users,
    value: 'KNMP',
    suffix: '',
    label: 'Badan Hukum Koperasi',
    color: 'amber',
  },
]

const businessModelData = [
  { komponen: 'MoU Inisiator', detail: 'JE-P3 (brand leverage, jaringan 38 provinsi)' },
  { komponen: 'Penandatangan Kontrak', detail: 'KNMP (badan hukum koperasi)' },
  { komponen: 'Penerima Hak Usaha', detail: 'Anggota KNMP (minimal Tier 3)' },
  { komponen: 'Bentuk Usaha', detail: 'Sub-agen/mitra resmi/drop point' },
  {
    komponen: 'Ekspedisi Partner',
    detail: 'JT Express, JNE, SiCepat, AnterAja, TIKI, JT Cargo, Pos Indonesia',
  },
  { komponen: 'Revenue Model', detail: 'Komisi Rp1.000-3.000/paket' },
  { komponen: 'Pembagian', detail: '70% agen member - 20% KNMP - 10% JE-P3' },
  {
    komponen: 'Syarat',
    detail: 'Punya lokasi fisik (rumah/toko), smartphone, akses internet',
  },
]

const ekspedisiPartner = [
  { name: 'JT Express', icon: Truck },
  { name: 'JNE', icon: Package },
  { name: 'SiCepat', icon: Zap },
  { name: 'AnterAja', icon: Truck },
  { name: 'TIKI', icon: Package },
  { name: 'JT Cargo', icon: Truck },
  { name: 'Pos Indonesia', icon: Building },
]

const hakUsahaData = [
  { icon: Truck, title: 'Agen Logistik Multi-Ekspedisi', tier: 'T3+' },
  { icon: ShoppingBag, title: 'Marketplace Seller', tier: 'T1+' },
  { icon: Store, title: 'Gerai Sembako Koperasi', tier: 'T3+' },
  { icon: CreditCard, title: 'Simpan Pinjam', tier: 'T3+' },
  { icon: Warehouse, title: 'Gudang & Cold Storage', tier: 'T3+' },
  { icon: Plane, title: 'Haji & Umroh', tier: 'T3+' },
  { icon: Leaf, title: 'Pertanian Agregasi', tier: 'T3+' },
  { icon: GraduationCap, title: 'Pelatihan & Sertifikasi', tier: 'T2+' },
  { icon: HeartPulse, title: 'Apotek/Klinik Desa', tier: 'T4+' },
  { icon: PiggyBank, title: 'SHU Tahunan', tier: 'T3+' },
  { icon: Vote, title: 'Hak Suara RAT', tier: 'T1+' },
  { icon: LeafyGreen, title: 'Carbon Credits', tier: 'T3+' },
]

const jalurPendapatan = [
  {
    icon: ShoppingBag,
    title: 'Marketplace Commission',
    desc: 'Jual produk, fee hanya 2-3%',
    tier: 'T1+',
  },
  {
    icon: BookOpen,
    title: 'Training Royalti',
    desc: 'Jadi trainer bersertifikat',
    tier: 'T2+',
  },
  {
    icon: UserPlus,
    title: 'Affiliate/Referral',
    desc: 'Ajak member baru, komisi',
    tier: 'T1+',
  },
  {
    icon: Briefcase,
    title: 'Hak Usaha Operasional',
    desc: 'Agen logistik, gerai via KNMP',
    tier: 'T3+',
  },
  {
    icon: PiggyBank,
    title: 'SHU Koperasi',
    desc: 'Bagi hasil tahunan',
    tier: 'T3+',
  },
  {
    icon: Star,
    title: 'Layanan Premium',
    desc: 'Jual jasa konsultasi',
    tier: 'T2+',
  },
  {
    icon: BarChart3,
    title: 'Iklan & Promoted Listing',
    desc: 'Boost produk di marketplace',
    tier: 'T1+',
  },
]

export default function LogistikPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      {/* Hero Section */}
      <section className="pt-8 md:pt-12 pb-12 md:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="text-center"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="mb-6">
              <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 px-4 py-2 text-sm font-medium">
                <Truck className="w-4 h-4 mr-2" />
                Ekosistem Logistik JE-P3
              </Badge>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-emerald-600 via-amber-600 to-emerald-600 bg-clip-text text-transparent">
                Cold Chain Tracking
              </span>
              <br />
              <span className="text-gray-800">& Agen Logistik Multi-Ekspedisi</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8"
            >
              Jadilah agen logistik di bawah payung KNMP — JNT, JNE, SiCepat, AnterAja, Pos
              Indonesia dalam satu dashboard
            </motion.p>

            {/* Stats Highlight */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-amber-50 border border-amber-200 rounded-full px-6 py-3 mb-10"
            >
              <TrendingUp className="w-5 h-5 text-amber-600" />
              <span className="text-amber-700 font-semibold">
                Potensi Rp100.000-300.000/hari per agen dari komisi pengiriman
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg hover:shadow-xl transition-all px-8 py-6 text-lg"
                asChild
              >
                <a href="https://daftar.pppbisnis.com" target="_blank" rel="noopener noreferrer">
                  Daftar Jadi Agen Logistik
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-amber-400 text-amber-700 hover:bg-amber-50 px-8 py-6 text-lg"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Brosur Agen
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16"
          >
            {statsData.map((stat, index) => (
              <motion.div key={index} variants={scaleIn}>
                <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-white/80 backdrop-blur-sm">
                  <CardContent className="pt-6 pb-4">
                    <div
                      className={`w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center ${
                        stat.color === 'emerald'
                          ? 'bg-emerald-100 text-emerald-600'
                          : 'bg-amber-100 text-amber-600'
                      }`}
                    >
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-gray-800">
                      {stat.value}
                      <span className="text-lg text-gray-600">{stat.suffix}</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Model Bisnis Section */}
      <section id="model-bisnis" className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 px-4 py-2 mb-4">
                <Building className="w-4 h-4 mr-2" />
                Kerangka Kerja
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Model Bisnis{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  Agen Logistik KNMP
                </span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Struktur bisnis yang terorganisir dengan pembagian hak dan kewajiban yang jelas
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="overflow-hidden border-0 shadow-xl">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-600 hover:to-emerald-700">
                      <TableHead className="text-white font-semibold text-base w-1/3">
                        Komponen
                      </TableHead>
                      <TableHead className="text-white font-semibold text-base">Detail</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {businessModelData.map((row, index) => (
                      <TableRow
                        key={index}
                        className={index % 2 === 0 ? 'bg-emerald-50/50' : 'bg-white'}
                      >
                        <TableCell className="font-medium text-emerald-700">
                          {row.komponen}
                        </TableCell>
                        <TableCell className="text-gray-700">{row.detail}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Ekspedisi Partner Section */}
      <section id="ekspedisi" className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-amber-100 text-amber-700 border-amber-200 px-4 py-2 mb-4">
                <Truck className="w-4 h-4 mr-2" />
                Partner Resmi
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Ekspedisi Partner
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Terhubung dengan 7 ekspedisi terpercaya dalam satu dashboard terintegrasi
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4"
            >
              {ekspedisiPartner.map((partner, index) => (
                <motion.div key={index} variants={scaleIn}>
                  <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-0 bg-white group">
                    <CardContent className="flex flex-col items-center justify-center py-8 px-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-100 to-amber-100 flex items-center justify-center mb-4 group-hover:from-emerald-200 group-hover:to-amber-200 transition-all">
                        <partner.icon className="w-8 h-8 text-emerald-700" />
                      </div>
                      <p className="text-sm font-semibold text-gray-700 text-center">
                        {partner.name}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Simulasi Pendapatan Section */}
      <section id="pendapatan" className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-600 to-emerald-700">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8 md:gap-12 items-center"
          >
            <motion.div variants={fadeInUp} className="text-white">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2 mb-4">
                <Calculator className="w-4 h-4 mr-2" />
                Kalkulasi
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Simulasi Pendapatan Agen
              </h2>
              <p className="text-emerald-100 text-lg mb-8">
                Lihat potensi penghasilan realistis sebagai agen logistik JE-P3 dengan perhitungan
                berbasis data aktual
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-emerald-50">
                    <span className="font-semibold text-white">30 paket/hari</span> x Rp2.000
                    komisi = Rp60.000/hari
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-emerald-50">
                    <span className="font-semibold text-white">Rp1.800.000/bulan</span> income
                    tambahan
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-emerald-50">
                    Modal: hanya <span className="font-semibold text-white">Rp5-12 juta</span>{' '}
                    (termasuk Tier 3 membership)
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={scaleIn}>
              <Card className="bg-white shadow-2xl border-0">
                <CardHeader className="bg-gradient-to-r from-amber-50 to-emerald-50 rounded-t-xl">
                  <CardTitle className="flex items-center gap-2 text-emerald-700">
                    <DollarSign className="w-5 h-5" />
                    Estimasi Pendapatan Bulanan
                  </CardTitle>
                  <CardDescription>
                    Berdasarkan volume pengiriman rata-rata
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                      <span className="text-gray-600">Paket Harian</span>
                      <span className="font-bold text-lg text-gray-800">30 paket</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                      <span className="text-gray-600">Komisi per Paket</span>
                      <span className="font-bold text-lg text-gray-800">Rp2.000</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                      <span className="text-gray-600">Pendapatan Harian</span>
                      <span className="font-bold text-lg text-emerald-600">Rp60.000</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-gradient-to-r from-emerald-50 to-amber-50 rounded-xl">
                      <span className="font-semibold text-gray-700">Pendapatan Bulanan</span>
                      <span className="font-bold text-2xl bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                        Rp1.800.000
                      </span>
                    </div>
                    <div className="text-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 inline mr-1" />
                      ROI dalam 3-6 bulan
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Alignment KDMP Section */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-blue-100 text-blue-700 border-blue-200 px-4 py-2 mb-4">
                <Globe className="w-4 h-4 mr-2" />
                Integrasi Nasional
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Alignment Pos Indonesia & KDMP
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Pos Indonesia sudah punya 4.000 Kantor Pos + 28.000 Agen Pos. KDMP bisa jadi Agen Pos baru dengan KNMP sebagai sistem operasi digital.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="grid md:grid-cols-3 gap-6">
              <Card className="border-2 border-emerald-100 hover:border-emerald-300 transition-colors">
                <CardContent className="pt-6">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center mb-4">
                    <Building className="w-7 h-7 text-emerald-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Infrastruktur Pos</h3>
                  <p className="text-gray-600">
                    Pos Indonesia sudah punya 4.000 Kantor Pos + 28.000 Agen Pos siap
                    dimanfaatkan
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-amber-100 hover:border-amber-300 transition-colors">
                <CardContent className="pt-6">
                  <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mb-4">
                    <Zap className="w-7 h-7 text-amber-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">KDMP Digital</h3>
                  <p className="text-gray-600">
                    KDMP bisa jadi Agen Pos baru — KNMP menjadi sistem operasi digital di
                    belakangnya
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-100 hover:border-blue-300 transition-colors">
                <CardContent className="pt-6">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-4">
                    <Target className="w-7 h-7 text-blue-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Triple Win</h3>
                  <p className="text-gray-600">
                    Pos Indonesia handle fisik, KNMP handle digital (marketplace + payment +
                    tracking)
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Hak Usaha Section */}
      <section id="hak-usaha" className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-emerald-50/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 px-4 py-2 mb-4">
                <Award className="w-4 h-4 mr-2" />
                Keuntungan Member
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                12 Hak Usaha yang Didapat{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  (T3+)
                </span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Selain menjadi agen logistik, member Tier 3+ mendapatkan akses ke berbagai hak
                usaha eksklusif di bawah payung KNMP
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
            >
              {hakUsahaData.map((item, index) => (
                <motion.div key={index} variants={scaleIn}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-white group">
                    <CardContent className="pt-6 pb-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-amber-100 flex items-center justify-center group-hover:from-emerald-200 group-hover:to-amber-200 transition-all">
                          <item.icon className="w-6 h-6 text-emerald-700" />
                        </div>
                        <Badge
                          variant="outline"
                          className="text-xs border-amber-300 text-amber-700"
                        >
                          {item.tier}
                        </Badge>
                      </div>
                      <p className="font-semibold text-gray-800 text-sm leading-tight">
                        {item.title}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 7 Jalur Pendapatan Section */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-amber-100 text-amber-700 border-amber-200 px-4 py-2 mb-4">
                <TrendingUp className="w-4 h-4 mr-2" />
                Multiple Income Streams
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                7 Jalur Pendapatan Member
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Maksimalkan penghasilan Anda dengan berbagai sumber pendapatan yang tersedia di ekosistem JE-P3
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {jalurPendapatan.map((item, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  className={index === 6 ? 'sm:col-span-2 lg:col-span-1' : ''}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-l-emerald-500 group">
                    <CardContent className="pt-6 pb-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-amber-100 flex items-center justify-center flex-shrink-0 group-hover:from-emerald-200 group-hover:to-amber-200 transition-all">
                          <item.icon className="w-6 h-6 text-emerald-700" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-gray-800">{item.title}</h4>
                            <Badge
                              variant="outline"
                              className="text-xs border-emerald-300 text-emerald-700"
                            >
                              {item.tier}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-700 via-emerald-600 to-amber-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp}>
              <Shield className="w-16 h-16 text-white/80 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Siap Menjadi Agen Logistik?
              </h2>
              <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
                Bergabunglah dengan ekosistem JE-P3 dan raih potensi penghasilan Rp100.000-300.000
                per hari sebagai agen logistik multi-ekspedisi
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <Button
                  size="lg"
                  className="bg-white text-emerald-700 hover:bg-emerald-50 shadow-xl px-8 py-6 text-lg"
                  asChild
                >
                  <a href="https://daftar.pppbisnis.com" target="_blank" rel="noopener noreferrer">
                    Daftar Jadi Agen Logistik
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Brosur Agen
                </Button>
              </div>

              <p className="text-emerald-200 text-sm">
                Pilih Tier 3 untuk mendapatkan hak usaha agen logistik
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

