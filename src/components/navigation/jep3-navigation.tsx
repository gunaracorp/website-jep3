'use client'

import { useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
  Menu as MenuIcon,
  X,
  ChevronDown,
  Globe2,
  Sparkles,
  Users,
  GraduationCap,
  Crown,
  Tv,
  Home,
  Leaf,
  Truck,
  Wrench,
  Building2,
  ShoppingCart,
  Map,
  MapPin,
  Monitor,
  Code,
  Award,
  Star,
  Gem,
  Share2,
  Newspaper,
  TrendingUp,
  DollarSign,
  FileText,
  ArrowRight,
  Layers,
  Network
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

// Main menu categories - lebih terorganisir
const menuCategories = [
  {
    label: 'Beranda',
    items: [
      { name: 'Beranda', href: '#hero', icon: Home, description: 'Halaman utama' },
      { name: 'Struktur Ekosistem', href: '#ecosystem', icon: Layers, description: '7-Layer Ekosistem' },
      { name: 'Fitur & Layanan', href: '#features', icon: Network, description: 'Platform lengkap' },
      { name: 'Dampak Ekonomi', href: '#impact', icon: TrendingUp, description: 'Proyeksi 2026-2030' },
    ]
  },
  {
    label: 'Ekosistem',
    items: [
      { name: 'Pangan', href: '#pangan', icon: Leaf, description: 'Agrikultur digital' },
      { name: 'Logistik', href: '#logistik', icon: Truck, description: 'Cold chain tracking' },
      { name: 'Jasa', href: '#jasa', icon: Wrench, description: 'Layanan pendukung' },
      { name: 'Holding', href: '#holding', icon: Building2, description: 'Grup usaha' },
      { name: 'Trading', href: '#trading', icon: ShoppingCart, description: 'B2B & B2C' },
      { name: 'Koperasi', href: '#koperasi', icon: Building2, description: 'KNMP' },
      { name: 'UKM-UMKM', href: '#UKM-UMKM', icon: Building2, description: 'UKM-UMKM' },
    ]
  },
  {
    label: 'Pimpinan',
    items: [
      { name: 'Bakornas', href: '/bakornas', icon: Building2, description: 'Struktur Organisasi Bakornas' },
      { name: 'Bakorwil', href: '/bakorwil', icon: Map, description: 'Badan Koordinasi Wilayah' },
      { name: 'Bakorcab', href: '/bakorcab', icon: MapPin, description: 'Badan Koordinasi Cabang' },
      { name: 'Bakorancam', href: '#bakorancam', icon: MapPin, description: 'Badan Koordinasi Kecamatan' },
      { name: 'Bakordeka', href: '#bakordeka', icon: Users, description: 'Badan Koordinasi Desa' },
    ]
  },
    {
    label: 'Investasi',
    items: [
      { name: 'Investasi Menguntungkan', href: '#investor', icon: TrendingUp, description: 'Invest & grow' },
      { name: 'Waktu Investasi', href: '#financial', icon: DollarSign, description: 'ROI projections' },
      { name: 'Dokumen Investasi', href: '#documents', icon: FileText, description: 'Pitch deck & more' },
    ]
  },
  {
    label: 'Edukasi',
    items: [
      { name: 'Diklat PPP', href: '#diklat', icon: GraduationCap, description: 'Program pendidikan' },
      { name: 'Pendidikan Digital', href: '#pendidikan-digital', icon: Monitor, description: 'Kursus online' },
      { name: 'Pelatihan Digital', href: '#pelatihan-digital', icon: Code, description: 'Praktik & workshop' },
      { name: 'Sertifikasi', href: '#sertifikasi', icon: Award, description: 'Sertifikat profesional' },
    ]
  },
  {
    label: 'Member',
    items: [
      { name: 'Daftar Member', href: '#registration', icon: Crown, description: 'Join JE-P3' },
      { name: 'Standar', href: '#standar', icon: Star, description: 'Membership basic' },
      { name: 'Gold', href: '#gold', icon: Crown, description: 'Membership premium' },
      { name: 'Diamond', href: '#diamond', icon: Gem, description: 'Membership elite' },
    ]
  },
  {
    label: 'Media',
    items: [
      { name: 'Media JE-P3', href: '#media', icon: Tv, description: 'Pusat informasi' },
      { name: 'TV JE-P3', href: '#tv-jep3', icon: Tv, description: 'Video konten' },
      { name: 'Medsos JE-P3', href: '#medsos-jep3', icon: Share2, description: 'Social media' },
      { name: 'Berita', href: '#news', icon: Newspaper, description: 'Update terkini' },
    ]
  },

]

// Mobile Menu Component with Portal
function MobileMenu({
  mobileMenuOpen,
  setMobileMenuOpen,
  activeMenu,
  handleMenuClick,
  menuCategories,
  handleCategoryHover,
  closeAllMenus,
}: {
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
  activeMenu: string | null
  handleMenuClick: (menu: string) => void
  menuCategories: typeof menuCategories
  handleCategoryHover: (category: string) => void
  closeAllMenus: () => void
}) {
  if (!mobileMenuOpen) return null

  return createPortal(
    <>
      {/* Backdrop - z-index sangat tinggi */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm lg:hidden"
        onClick={() => setMobileMenuOpen(false)}
        style={{ zIndex: 999998 }}
      />

      {/* Menu Content - z-index paling tinggi */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-y-0 right-0 w-full max-w-sm bg-white dark:bg-gray-900 lg:hidden overflow-y-auto shadow-2xl"
        style={{ zIndex: 999999 }}
      >
        <div className="p-6">
          {/* Mobile Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="relative flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                <Image 
                  src="/logo-jep3.png" 
                  alt="JE-P3 Logo"
                  fill
                  className="object-contain rounded-lg"
                />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">JE-P3</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">Menu Navigasi</p>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Menu Items */}
          <div className="space-y-2">
            {menuCategories.map((category) => (
              <div key={category.label}>
                <button
                  onClick={() => handleMenuClick(category.label)}
                  className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gradient-to-r hover:from-emerald-50 hover:to-amber-50 dark:hover:from-emerald-950/30 dark:hover:to-amber-950/30 transition-all group">
                 <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      category.label === 'Beranda' ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400' :
                      category.label === 'Ekosistem' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400' :
                      category.label === 'Pimpinan' ? 'bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400' :
                      category.label === 'Investasi' ? 'bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-400' :
                      category.label === 'Edukasi' ? 'bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-400' :
                      category.label === 'Member' ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400' :
                      category.label === 'Media' ? 'bg-pink-100 dark:bg-pink-900/50 text-pink-600 dark:text-pink-400' :
                      'bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400'
                    }`}>
                      {category.label === 'Beranda' && <Home className="w-5 h-5" />}
                      {category.label === 'Ekosistem' && <Layers className="w-5 h-5" />}
                      {category.label === 'Pimpinan' && <Users className="w-5 h-5" />}
                      {category.label === 'Investasi' && <DollarSign className="w-5 h-5" />}
                      {category.label === 'Edukasi' && <GraduationCap className="w-5 h-5" />}
                      {category.label === 'Member' && <Crown className="w-5 h-5" />}
                      {category.label === 'Media' && <Tv className="w-5 h-5" />}
                      
                    </div>
                    <div className="text-left">
                      <span className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
                        {category.label}
                      </span>
                      <span className="block text-xs text-gray-500 dark:text-gray-400">
                        {category.items.length} menu
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      activeMenu === category.label ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Submenu Items */}
                <AnimatePresence>
                  {activeMenu === category.label && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-14 pr-4 py-3 space-y-2">
                        {category.items.map((item, idx) => {
                          const Icon = item.icon
                          return (
                            <Link
                              key={idx}
                              href={item.href}
                              onClick={() => {
                                closeAllMenus()
                                setMobileMenuOpen(false)
                              }}
                              className="flex items-center gap-4 p-4 rounded-xl hover:bg-green-50 dark:hover:bg-green-950/30 transition-all group/item border border-transparent hover:border-green-200 dark:hover:border-green-800"
                            >
                              <Icon className="w-5 h-5 text-green-600 dark:text-green-400 group-hover/item:text-green-700 dark:group-hover/item:text-green-300 transition-colors" />
                              <div className="flex-1 min-w-0">
                                <p className="text-base font-bold text-gray-900 dark:text-gray-100 group-hover/item:text-green-700 dark:group-hover/item:text-green-300 transition-colors">
                                  {item.name}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {item.description}
                                </p>
                              </div>
                            </Link>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
            <Button
              onClick={() => {
                document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' })
                setMobileMenuOpen(false)
              }}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-extrabold py-4 rounded-xl shadow-xl text-lg flex items-center justify-center gap-2"
            >
              <Crown className="w-5 h-5" />
              Join JE-P3
            </Button>
          </div>
        </div>
      </motion.div>
    </>,
    document.body
  )
}

export function JEP3Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  const handleCategoryHover = (category: string) => {
    setActiveCategory(category)
    setActiveMenu(null) // Reset active menu when changing category
  }

  const handleMenuClick = (menu: string) => {
    if (activeMenu === menu) {
      setActiveMenu(null)
      setActiveCategory(null)
    } else {
      setActiveMenu(menu)
    }
  }

  const closeAllMenus = () => {
    setActiveCategory(null)
    setActiveMenu(null)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-b border-emerald-100 dark:border-emerald-900/50 shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top Bar - Brand Info */}
        <div className="hidden md:flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Globe2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
              <span className="text-gray-600 dark:text-gray-400">
                83,763 Desa Terhubung
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="w-3 h-3 text-amber-600 dark:text-amber-400" />
              <span className="text-gray-600 dark:text-gray-400">
                195 Negara Target
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#investor" className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Investor Relations
            </a>
            <a href="#news" className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Berita
            </a>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo & Brand - Desktop Only */}
          <Link 
            href="/" 
            className="hidden lg:flex items-center gap-3 group"
            onClick={closeAllMenus}
          >
            <div className="relative flex-shrink-0" style={{ width: '48px', height: '48px' }}>
              <Image 
                src="/logo-jep3.png" 
                alt="JE-P3 Logo"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-600 bg-clip-text text-transparent leading-tight">
                JE-P3
              </h1>
            </div>
          </Link>

          {/* Mobile Logo - Full Header */}
          <Link
            href="/"
            className="lg:hidden flex items-center gap-2 group"
            onClick={closeAllMenus}
          >
            <div className="relative flex-shrink-0" style={{ width: '40px', height: '40px' }}>
              <Image 
                src="/logo-jep3.png" 
                alt="JE-P3 Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-lg font-bold bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-600 bg-clip-text text-transparent leading-tight truncate">
                JE-P3
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {menuCategories.map((category, idx) => (
              <div
                key={category.label}
                className="relative group/menu"
                onMouseEnter={() => handleCategoryHover(category.label)}
                onMouseLeave={closeAllMenus}
              >
                <Button
                  variant="ghost"
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-all ${
                    activeCategory === category.label || activeMenu === category.label
                      ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30'
                      : 'text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                  onClick={() => handleMenuClick(category.label)}
                >
                  {idx === 0 && <Home className="w-4 h-4" />}
                  {idx === 1 && <Layers className="w-4 h-4" />}
                  {idx === 2 && <Users className="w-4 h-4" />}
                  {idx === 3 && <GraduationCap className="w-4 h-4" />}
                  {idx === 4 && <Crown className="w-4 h-4" />}
                  {idx === 5 && <Tv className="w-4 h-4" />}
                  {idx === 6 && <DollarSign className="w-4 h-4" />}
                  <span>{category.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeMenu === category.label ? 'rotate-180' : 'group-hover/menu:rotate-180'
                    }`}
                  />
                </Button>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {(activeCategory === category.label || activeMenu === category.label) && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden z-50"
                    >
                      <div className="p-2">
                        {category.items.map((item, itemIdx) => {
                          const Icon = item.icon
                          return (
                            <Link
                              key={itemIdx}
                              href={item.href}
                              onClick={closeAllMenus}
                              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-emerald-50 hover:to-amber-50 dark:hover:from-emerald-950/30 dark:hover:to-amber-950/30 transition-all group/item"
                            >
                              <div className={`p-2 rounded-lg ${
                                idx % 2 === 0 
                                  ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400' 
                                  : 'bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400'
                              } group-hover/item:scale-110 transition-transform`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 group-hover/item:text-emerald-600 dark:group-hover/item:text-emerald-400 transition-colors">
                                  {item.name}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                  {item.description}
                                </p>
                              </div>
                              <ArrowRight className="w-4 h-4 text-gray-400 dark:text-gray-600 group-hover/item:text-emerald-600 dark:group-hover/item:text-emerald-400 opacity-0 group-hover/item:opacity-100 -translate-x-1 group-hover/item:translate-x-0 transition-all" />
                            </Link>
                          )
                        })}
                      </div>
                      {category.label === 'Beranda' && (
                        <div className="px-4 py-3 bg-gradient-to-r from-emerald-50 to-amber-50 dark:from-emerald-950/30 dark:to-amber-950/30 border-t border-gray-100 dark:border-gray-800">
                          <Link
                            href="#registration"
                            onClick={closeAllMenus}
                            className="flex items-center justify-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                          >
                            <Sparkles className="w-4 h-4" />
                            Daftar Sekarang
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              onClick={() => {
                document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="bg-gradient-to-r from-emerald-600 to-amber-600 hover:from-emerald-700 hover:to-amber-700 text-white font-semibold px-6 py-2.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <Crown className="w-4 h-4" />
              Join JE-P3
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all active:scale-95"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <MenuIcon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>


      </div>

      {/* Mobile Menu with Portal - renders outside header */}
      <MobileMenu
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeMenu={activeMenu}
        handleMenuClick={handleMenuClick}
        menuCategories={menuCategories}
        handleCategoryHover={handleCategoryHover}
        closeAllMenus={closeAllMenus}
      />
    </header>
  )
}
