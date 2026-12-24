'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { AnimatedIcon } from '@/components/ui/animated-icon'
import {
  User,
  Building2,
  MapPin,
  Map,
  Phone,
  Mail,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Crown,
  Globe2,
  Trophy,
  Sparkles,
  TrendingUp,
  Clock,
  Shield,
  Award,
  Star,
  Zap,
  ExternalLink,
  PartyPopper,
} from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { TIERS, formatRupiah } from '@/lib/tiers'

// Konfigurasi tampilan per tier (harga & nama diambil dari katalog kanonik TIERS)
const tierUI: Record<
  string,
  {
    quota: string
    for: string
    icon: React.ElementType
    recommended?: boolean
    color: string
    badge: string
    features: string[]
  }
> = {
  petani: {
    quota: '83.763 slot (1 per desa)',
    for: 'Petani & Pekebun Indonesia',
    icon: Sparkles,
    color: 'from-amber-400 to-amber-600',
    badge: 'BEASISWA DIGITAL',
    features: [
      'Akses pppbisnis.com Full',
      'Passport Blockchain Digital',
      'Dashboard Manajemen Hasil Panen',
      'Pelatihan Digital Farming',
      'Akses Marketplace Desa',
      'Sertifikasi Produk Ekspor',
      'Akses Komunitas Tani Digital',
      'Consultation Gratis Pakar Agrikultur',
    ],
  },
  founding: {
    quota: '10.000 slot eksklusif',
    for: 'Pengusaha Desa/Kota, Kader PPP, Non-PPP',
    icon: Crown,
    recommended: true,
    color: 'from-emerald-500 to-amber-500',
    badge: 'POPULER',
    features: [
      'Profil di direktori pengusaha JE-P3 nasional',
      'Akses marketplace & JP3 Pay',
      'Prioritas program pelatihan batch awal',
      'Badge "Founding Member" di profil & sertifikat digital',
      'Akses grup komunitas eksklusif',
      'Free Banner Profile JE-P3',
      'Akses Early-Stage Investment',
      'Priority Customer Support',
      'Exclusive Webinar Series',
      'Digital Marketing Kit',
    ],
  },
  koperasi: {
    quota: '83.763 slot (1 per desa)',
    for: 'Pengurus Koperasi/BUMDes',
    icon: Building2,
    color: 'from-blue-500 to-cyan-500',
    badge: 'KOLEKTIF',
    features: [
      'Akses modul agregasi hasil produksi',
      'Slot prioritas sebagai hub utama di desa/kecamatan',
      'Undangan ke "Koperasi Digital Nasional" 2x setahun',
      'Fitur distribusi keuntungan otomatis',
      'Laporan keuangan terintegrasi blockchain',
      'Dashboard Multi-Desa Management',
      'Supply Chain Access Prioritas',
      'Grants & Funding Opportunities',
      'Training Kepemimpinan Digital',
      'Co-Branding Koperasi Digital',
      'API Integration Partners',
      'Monthly Performance Report',
    ],
  },
  kecamatan: {
    quota: '7.213 kecamatan (1 per kecamatan)',
    for: 'Pengusaha Lokal, Tokoh Masyarakat, Pengusaha UMKM',
    icon: MapPin,
    color: 'from-purple-500 to-pink-500',
    badge: 'KECAMATAN',
    features: [
      'Eksklusif: "Channel Resmi Ekosistem" di wilayah',
      'Hak mengelola 10–20 desa di wilayahnya',
      'Akses langsung ke National Board',
      'Bagi hasil transaksi & pelatihan wilayah',
      'Desa Sponsorship Program (sponsor 5 desa)',
      'Logistics Hub Eksklusif Kecamatan',
      'Real-time Dashboard Analytics',
      'Territory Protection Guarantee',
      'Priority Export Access',
      'Custom Business Model Support',
      'Digital Transformation Workshop',
      'Regional Networking Events',
      'Annual Strategic Planning Session',
      'Branding & Marketing Material',
    ],
  },
  kabupaten: {
    quota: '514 kabupaten/kota (1 per kabupaten)',
    for: 'Pengusaha Lokal/Koalisi, Bupati/Walikota, Tokoh Daerah',
    icon: Map,
    color: 'from-violet-500 to-fuchsia-500',
    badge: 'KABUPATEN',
    features: [
      'Channel resmi untuk kota/kabupaten besar',
      'Koordinasi koperasi, BUMDes, & pengusaha lokal',
      'Implementasi smart village skala kota',
      'Akses program nasional & regional',
      'Leaderboard nasional & reward system',
      'Managing 10–100 Desa Access',
      'Distribution Hub Regional',
      'Cross-Region Trade Access',
      'Government Partnership Support',
      'Policy Advisory Services',
      'Infrastructure Development Planning',
      'Quarterly Business Review',
      'Exclusive Investor Network',
      'Global Market Access Priority',
      'AI-Powered Business Intelligence',
      'Custom Mobile App White-label',
      'Dedicated Account Manager',
    ],
  },
  provinsi: {
    quota: '38 provinsi (1 per provinsi)',
    for: 'Pengusaha Strategis, Gubernur, Konglomerat Daerah',
    icon: Globe2,
    color: 'from-rose-500 to-orange-500',
    badge: 'PROVINSI',
    features: [
      'Channel resmi untuk seluruh provinsi',
      'Akses dewan nasional JE-P3',
      'Perencanaan program regional bersama National Board',
      'Forum "Koperasi Digital Nasional"',
      'Jaringan investor & peluang bisnis regional',
      'Managing Multiple Kabupaten Access',
      'Provincial Trade Hub Authority',
      'National & International Export License',
      'Government Relations Support',
      'Strategic Partnership Allocation',
      'Blockchain-Based Province System',
      'Digital Economy Blueprint Access',
      'VIP Event Access (National/International)',
      'Private Equity Funding Opportunities',
      'Custom Province Ecosystem',
      'Dedicated Provincial Team',
      'Revenue Sharing Multi-Tier',
      'Technology Infrastructure Setup',
      'Legal & Compliance Advisory',
      'Media & PR Campaign Support',
    ],
  },
  regional: {
    quota: '10 slot (invitation only)',
    for: 'Investor Global, Konglomerat Nasional, Sovereign Wealth Fund',
    icon: Trophy,
    color: 'from-amber-400 to-yellow-500',
    badge: 'STRATEGIS',
    features: [
      'Kursi di "National Economic Council" JE-P3',
      'Akses laporan dampak nasional teragregat',
      'Data strategis nasional (bukan individual)',
      'Co-branding program desa digital nasional',
      'Prioritas di semua program pilot nasional',
      'Access to 83.763 Villages Network',
      'Global Trade Partnership Authority',
      'Sovereign Data Access Right',
      'Multi-Billion Dollar Deal Flow',
      'National Infrastructure Participation',
      'Private Policy Advisory Board',
      'Custom Strategic Initiative',
      'Exclusive Boardroom Access',
      'International Summit Pass',
      'Dedicated Government Liaison',
      'Full Ecosystem Profit Sharing',
      'White-label Platform License',
      'Custom Blockchain Implementation',
      'National Media Partnership',
      'Annual National Economic Summit Host',
      'Legacy Digital Monument',
      'Lifetime Recognition Award',
      'Succession Planning Support',
      'Family Wealth Management Access',
    ],
  },
}

interface SuccessData {
  registrationId: string
  tierName: string
  paymentDeadline: string
}

export function RegistrationSection() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedTier, setSelectedTier] = useState<string | null>(null)
  const [expandedTier, setExpandedTier] = useState<string | null>(null)
  const [successData, setSuccessData] = useState<SuccessData | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: '',
    village: '',
    district: '',
    province: '',
    description: '',
    membershipTier: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'website' }),
      })
      const result = await response.json().catch(() => null)

      if (response.ok && result?.success) {
        setSuccessData({
          registrationId: result.data.registrationId,
          tierName: result.data.tierName,
          paymentDeadline: result.data.paymentDeadline,
        })
        toast({
          title: 'Pendaftaran Berhasil!',
          description: `ID Pendaftaran Anda: ${result.data.registrationId}. Tim kami akan segera menghubungi Anda.`,
        })
        window.setTimeout(() => {
          document
            .getElementById('form-pendaftaran')
            ?.scrollIntoView({ behavior: 'smooth' })
        }, 150)
      } else {
        toast({
          title: 'Pendaftaran Gagal',
          description:
            result?.error ||
            'Terjadi kesalahan. Silakan periksa data Anda dan coba lagi.',
          variant: 'destructive',
        })
      }
    } catch (error) {
      toast({
        title: 'Kesalahan Koneksi',
        description: 'Terjadi kesalahan koneksi. Silakan coba lagi.',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleTierCardClick = (tierId: string) => {
    setSelectedTier(tierId)
    setFormData(prev => ({ ...prev, membershipTier: tierId }))
    window.setTimeout(() => {
      document
        .getElementById('form-pendaftaran')
        ?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="registration" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-4 animate-fade-in-up">
            <Badge className="px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 animate-pop-in">
              Bergabung Sekarang
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-animate bg-gradient-to-r from-emerald-600 via-amber-600 to-emerald-600 bg-clip-text text-transparent animate-text-reveal">
              Jadilah Bagian dari JE-P3
            </h2>
            <p
              className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              Daftar sekarang dan mulai perjalanan transformasi ekonomi Anda bersama ekosistem
              pengusaha terbesar di Indonesia.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold btn-shine"
              >
                <Link href="/daftar" className="inline-flex items-center gap-2">
                  Buka Formulir Pre-Launch Lengkap
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Banner Pre-launch */}
          <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="bg-green-900 rounded-2xl p-6 text-center shadow-xl relative overflow-hidden border-2 border-green-800">
              <div className="absolute inset-0 bg-green-800/30 animate-pulse" />
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-center gap-3">
                  <Crown className="w-8 h-8 text-amber-400 animate-pulse" />
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    Membership JE-P3 – Sekali Bayar Seumur Hidup
                  </h3>
                </div>
                <p className="text-white/90 text-sm md:text-base">
                  Jadilah salah satu dari{' '}
                  <span className="font-bold text-amber-300">10.000 Founding Member</span> pertama
                  JE-P3!
                  <span className="block mt-1">
                    Diskon 75% – bayar sekali saja, akses seumur hidup.
                  </span>
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                  <Badge className="bg-amber-500/90 hover:bg-amber-500 text-white px-4 py-2 rounded-full flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Sisa ~7.000 slot
                  </Badge>
                  <Badge className="bg-amber-500/90 hover:bg-amber-500 text-white px-4 py-2 rounded-full flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Promo berakhir 28 Februari 2026
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Membership tiers – harga sinkron dengan katalog kanonik & API /api/register */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
            {TIERS.map((tier, index) => {
              const ui = tierUI[tier.id]
              if (!ui) return null
              const TierIcon = ui.icon
              const isSelected = selectedTier === tier.id
              const isExpanded = expandedTier === tier.id
              const visibleFeatures = isExpanded
                ? ui.features
                : ui.features.slice(0, 3)
              return (
                <Card
                  key={tier.id}
                  onClick={() => handleTierCardClick(tier.id)}
                  className={`border-2 transition-all hover:shadow-2xl hover:-translate-y-1 card-3d-tilt card-hover-lift cursor-pointer scroll-fade-in visible ${
                    ui.recommended
                      ? 'border-amber-400 dark:border-amber-600 ring-2 ring-amber-200 dark:ring-amber-800 relative overflow-hidden'
                      : 'border-gray-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-700'
                  } ${isSelected ? 'border-emerald-500 dark:border-emerald-500' : ''}`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  {ui.recommended && (
                    <div className="absolute top-0 right-0">
                      <Badge className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg animate-pulse-glow">
                        Paling Populer
                      </Badge>
                    </div>
                  )}
                  {isSelected && (
                    <div className="absolute top-0 left-0">
                      <Badge className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Dipilih
                      </Badge>
                    </div>
                  )}

                  <div className={`bg-gradient-to-br ${ui.color} p-4 -mt-6`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                        <TierIcon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                      </div>
                      <div className="text-right">
                        <p className="text-xs md:text-sm text-white/80">
                          {tier.price === 0 ? 'Beasiswa Digital' : 'Promo Spesial'}
                        </p>
                        <p className="text-xl md:text-2xl font-bold text-white leading-tight">
                          {formatRupiah(tier.price)}
                        </p>
                        {tier.originalPrice && (
                          <p className="text-xs md:text-sm text-white/70 line-through opacity-70">
                            {formatRupiah(tier.originalPrice)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <CardHeader className="space-y-3 pt-4">
                    <CardTitle
                      className={`text-xl md:text-2xl font-bold text-gradient-animate leading-tight ${
                        ui.recommended
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-gray-900 dark:text-gray-100'
                      }`}
                    >
                      {tier.name}
                    </CardTitle>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                      <Badge
                        variant="outline"
                        className="text-xs sm:text-sm font-semibold text-wrap break-words max-w-full"
                      >
                        {ui.badge}
                      </Badge>
                      <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        {ui.quota}
                      </span>
                    </div>
                    <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                      {ui.for}
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {tier.originalPrice && tier.price > 0 && (
                      <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
                        <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-sm md:text-base font-semibold text-emerald-700 dark:text-emerald-300">
                          Diskon promo: 75% OFF • sekali bayar
                        </span>
                      </div>
                    )}
                    {tier.price === 0 && (
                      <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 dark:bg-amber-950/30 rounded-lg">
                        <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <span className="text-sm md:text-base font-semibold text-amber-700 dark:text-amber-300">
                          GRATIS • Dibiayai Ekosistem
                        </span>
                      </div>
                    )}

                    <div className="space-y-3">
                      {visibleFeatures.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-start gap-3 group/feature">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5 icon-hover-glow" />
                          <span className="text-sm md:text-base text-gray-700 dark:text-gray-300 group-hover/feature:text-emerald-600 dark:group-hover/feature:text-emerald-400 transition-colors leading-relaxed">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    {ui.features.length > 3 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setExpandedTier(isExpanded ? null : tier.id)}
                        className="w-full text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 py-3"
                      >
                        {isExpanded
                          ? 'Tampilkan lebih sedikit'
                          : `+${ui.features.length - 3} fitur lainnya`}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Why join now – card harus selalu terlihat (tanpa section-fade) */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-amber-950/30 card-3d-tilt card-hover-lift cursor-pointer animate-shimmer">
              <CardContent className="p-8 md:p-12">
                <div className="text-center space-y-6">
                  <div className="flex justify-center mb-4">
                    <Star className="w-12 h-12 text-amber-500 animate-pulse" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gradient-animate bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                    Mengapa Harus Gabung Sekarang?
                  </h3>

                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-left max-w-3xl mx-auto border-2 border-gray-100 dark:border-gray-700 space-y-4">
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        Bayangkan 5 tahun ke depan...
                      </span>
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      Nama Anda tercatat sebagai salah satu dari{' '}
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        10.000 founding member
                      </span>{' '}
                      yang berani pas pre-launch. Saat desa-desa mulai panen ekspor dan koperasi
                      menjadi hub global, Anda bisa berkata:
                    </p>
                    <p className="text-lg italic text-gray-900 dark:text-gray-100 font-semibold bg-gradient-to-r from-emerald-50 to-amber-50 dark:from-emerald-950/30 dark:to-amber-950/50 px-6 py-4 rounded-lg">
                      "Saya ada di sana sejak baris pertama, bukan penonton belakangan."
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      Dengan Rp250.000 sekali bayar seumur hidup, Anda mengunci posisi di ekosistem
                      yang ditargetkan memiliki nilai transaksi Rp1 triliun lebih per tahun.
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-4 mt-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Crown className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-gray-700 dark:text-gray-300">Founding Member</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-gray-700 dark:text-gray-300">Blockchain Passport</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-gray-700 dark:text-gray-300">Founding Congress</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form pendaftaran – tersambung ke API /api/register (data tersimpan di database) */}
          <div
            id="form-pendaftaran"
            className="animate-fade-in-up scroll-mt-24"
            style={{ animationDelay: '0.5s' }}
          >
            <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-amber-50 dark:from-emerald-950/30 dark:to-emerald-950/30 card-3d-tilt card-glow-hover animate-shimmer">
              <CardContent className="p-8 md:p-12">
                {successData ? (
                  <div className="space-y-6 text-center animate-fade-in-up">
                    <div className="flex justify-center">
                      <div className="p-4 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/40">
                        <PartyPopper className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gradient-animate bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                      Pendaftaran Berhasil!
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                      Terima kasih telah bergabung dengan JE-P3. Simpan ID pendaftaran Anda — tim
                      kami akan menghubungi Anda melalui WhatsApp/email.
                    </p>
                    <div className="bg-white dark:bg-gray-800 border-2 border-emerald-300 dark:border-emerald-700 rounded-2xl px-8 py-6 inline-block">
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">ID PENDAFTARAN</p>
                      <p className="text-xl md:text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                        {successData.registrationId}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>
                        Paket: <strong className="text-gray-900 dark:text-gray-100">{successData.tierName}</strong>
                      </span>
                      <span>
                        Batas pembayaran:{' '}
                        <strong className="text-gray-900 dark:text-gray-100">
                          {new Date(successData.paymentDeadline).toLocaleString('id-ID', {
                            dateStyle: 'long',
                            timeStyle: 'short',
                          })}
                        </strong>
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                      <Button asChild variant="outline" className="border-emerald-300">
                        <Link href="/daftar">Buka Formulir Pre-Launch Lengkap</Link>
                      </Button>
                    </div>
                  </div>
                ) : (
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Benefit list */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gradient-animate bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent animate-fade-in-up">
                        Isi Formulir Pendaftaran
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Lengkapi data Anda untuk mendaftar ke JE-P3. Pilih paket di atas atau
                        langsung isi di bawah ini.
                      </p>
                    </div>

                    <div className="space-y-4 stagger-children">
                      {[
                        {
                          icon: Globe2,
                          title: 'Akses Pasar Global',
                          description: 'Terhubung langsung ke pembeli di 195 negara.',
                        },
                        {
                          icon: Building2,
                          title: 'Infrastruktur Digital Siap Pakai',
                          description: 'Marketplace, fintech, logistik, dan akademi dalam satu platform.',
                        },
                        {
                          icon: Briefcase,
                          title: 'Pendampingan & Pelatihan',
                          description: 'JE-P3 Academy dengan sertifikasi profesional bertingkat.',
                        },
                        {
                          icon: Shield,
                          title: 'Transparansi Blockchain',
                          description: 'Setiap transaksi tercatat dan dapat diverifikasi.',
                        },
                      ].map((item, index) => {
                        const Icon = item.icon
                        return (
                          <div
                            key={index}
                            className="flex gap-4 group cursor-pointer hover:translate-x-2 transition-transform"
                          >
                            <div className="flex-shrink-0">
                              <AnimatedIcon
                                animation={index % 2 === 0 ? 'wiggle' : 'scale-pulse'}
                                delay={index * 120}
                                duration={2}
                              >
                                <div className="p-3 bg-emerald-100 dark:bg-emerald-900/50 rounded-full icon-hover-glow icon-hover-lift">
                                  <Icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                </div>
                              </AnimatedIcon>
                            </div>
                            <div className="space-y-1">
                              <h4 className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                {item.title}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Nama Lengkap *</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <Input
                              id="name"
                              name="name"
                              required
                              placeholder="Nama lengkap Anda"
                              className="pl-10"
                              value={formData.name}
                              onChange={handleChange}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              required
                              placeholder="email@contoh.com"
                              className="pl-10"
                              value={formData.email}
                              onChange={handleChange}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">No. WhatsApp/Telepon *</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <Input
                              id="phone"
                              name="phone"
                              type="tel"
                              required
                              placeholder="08xxxxxxxxxx"
                              className="pl-10"
                              value={formData.phone}
                              onChange={handleChange}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="businessType">Tipe Bisnis *</Label>
                          <div className="relative">
                            <Briefcase className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <Input
                              id="businessType"
                              name="businessType"
                              required
                              placeholder="Petani / Koperasi / Eksportir"
                              className="pl-10"
                              value={formData.businessType}
                              onChange={handleChange}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="businessName">Nama Bisnis / Koperasi</Label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <Input
                            id="businessName"
                            name="businessName"
                            placeholder="Nama bisnis Anda"
                            className="pl-10"
                            value={formData.businessName}
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="membershipTier">Pilih Paket Keanggotaan *</Label>
                        <div className="relative">
                          <Crown className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <select
                            id="membershipTier"
                            name="membershipTier"
                            required
                            className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                            value={formData.membershipTier}
                            onChange={handleChange}
                          >
                            <option value="">Pilih Paket Keanggotaan</option>
                            {TIERS.map(tier => (
                              <option key={tier.id} value={tier.id}>
                                {tier.name} – {formatRupiah(tier.price)}
                              </option>
                            ))}
                          </select>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Klik kartu paket di atas untuk memilih otomatis &amp; melihat detail
                          benefit.
                        </p>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="village">Desa *</Label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <Input
                              id="village"
                              name="village"
                              required
                              placeholder="Nama desa"
                              className="pl-10"
                              value={formData.village}
                              onChange={handleChange}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="district">Kecamatan *</Label>
                          <Input
                            id="district"
                            name="district"
                            required
                            placeholder="Kecamatan"
                            value={formData.district}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="province">Provinsi *</Label>
                          <Input
                            id="province"
                            name="province"
                            required
                            placeholder="Provinsi"
                            value={formData.province}
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Ceritakan Tentang Bisnis Anda</Label>
                        <Textarea
                          id="description"
                          name="description"
                          rows={4}
                          placeholder="Jelaskan jenis produk, kapasitas produksi, dan target pasar Anda..."
                          value={formData.description}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold btn-shine btn-bounce btn-glow magnetic-btn ripple-btn"
                    >
                      {isSubmitting ? 'Mengirim...' : 'Daftar Sekarang'}
                      {!isSubmitting && (
                        <AnimatedIcon animation="slide-in-right" duration={0.3}>
                          <ArrowRight className="ml-2 w-5 h-5" />
                        </AnimatedIcon>
                      )}
                    </Button>

                    <p className="text-center text-xs md:text-sm text-gray-600 dark:text-gray-400">
                      Dengan mendaftar, Anda menyetujui{' '}
                      <a
                        href="#"
                        className="text-emerald-600 dark:text-emerald-400 hover:underline"
                      >
                        Syarat &amp; Ketentuan
                      </a>{' '}
                      dan{' '}
                      <a
                        href="#"
                        className="text-emerald-600 dark:text-emerald-400 hover:underline"
                      >
                        Kebijakan Privasi
                      </a>{' '}
                      JE-P3.
                    </p>
                  </form>
                </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
