// Katalog keanggotaan kanonik JE-P3.
// Dipakai bersama oleh section pendaftaran (landing) dan API /api/register
// agar harga & nama tier selalu sinkron di seluruh situs.

export interface Tier {
  id: string
  name: string
  price: number
  originalPrice?: number
  description: string
}

export const TIERS: Tier[] = [
  {
    id: 'petani',
    name: 'Petani Digital (Beasiswa)',
    price: 0,
    description: 'Subsidi Ekosistem untuk Petani & Pekebun',
  },
  {
    id: 'founding',
    name: 'Anggota Awal JE-P3',
    price: 250000,
    originalPrice: 1000000,
    description: 'Kuasai Cara Bertahan Hidup & Raup Cuan di Era Digital',
  },
  {
    id: 'koperasi',
    name: 'Koperasi & BUMDes Aggregator',
    price: 2500000,
    originalPrice: 10000000,
    description: 'Modal Rp10 Juta – Aggregator Produk Desa',
  },
  {
    id: 'kecamatan',
    name: 'Regional Builder (Kecamatan)',
    price: 10000000,
    originalPrice: 40000000,
    description: 'Level Kecamatan – Monopol Area Eksklusif',
  },
  {
    id: 'kabupaten',
    name: 'Regional Builder (Kabupaten/Kota)',
    price: 15000000,
    originalPrice: 60000000,
    description: 'Level Kabupaten – Akses 10–100 Desa',
  },
  {
    id: 'provinsi',
    name: 'Regional Builder (Provinsi)',
    price: 125000000,
    originalPrice: 500000000,
    description: 'Level Provinsi – Akses Multi-Kabupaten',
  },
  {
    id: 'regional',
    name: 'National Strategic Partner',
    price: 1000000000,
    originalPrice: 4000000000,
    description: 'Level Nasional – Domination Multi-Sector',
  },
]

export const VALID_TIERS = TIERS.map((t) => t.id)

export function findTier(id: string): Tier | undefined {
  return TIERS.find((t) => t.id === id)
}

export function formatRupiah(amount: number): string {
  if (amount === 0) return 'GRATIS'
  return 'Rp' + amount.toLocaleString('id-ID')
}
