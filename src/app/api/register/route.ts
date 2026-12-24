import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { findTier, VALID_TIERS } from '@/lib/tiers';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Dukung dua skema payload: form landing (phone/membershipTier/village/...)
    // dan form pre-launch /daftar (whatsapp/tier/location).
    const name = (body.name || '').toString().trim();
    const whatsapp = (body.whatsapp || body.phone || '').toString();
    const email = (body.email || '').toString();
    const tierId = (body.tier || body.membershipTier || '').toString();
    const location =
      (body.location || '').toString().trim() ||
      [body.village, body.district, body.province]
        .map((v: unknown) => (v ? String(v).trim() : ''))
        .filter(Boolean)
        .join(', ');

    // Validate required fields
    if (!name || !whatsapp || !email || !tierId || !location) {
      return NextResponse.json(
        { error: 'Semua field wajib diisi (nama, WhatsApp/telepon, email, paket, lokasi)' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Format email tidak valid' },
        { status: 400 }
      );
    }

    // Validate WhatsApp number (Indonesian format)
    const whatsappRegex = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;
    const cleanWhatsapp = whatsapp.replace(/[\s-]/g, '');
    if (!whatsappRegex.test(cleanWhatsapp)) {
      return NextResponse.json(
        { error: 'Nomor WhatsApp tidak valid. Gunakan format Indonesia (08xx)' },
        { status: 400 }
      );
    }

    // Tier validation (katalog kanonik dari src/lib/tiers.ts)
    const tier = findTier(tierId);
    if (!tier || !VALID_TIERS.includes(tierId)) {
      return NextResponse.json(
        { error: 'Tipe keanggotaan tidak valid' },
        { status: 400 }
      );
    }

    // Calculate registration timestamp
    const registrationTime = new Date().toISOString();
    const registrationDate = new Date().toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // Generate registration ID
    const registrationId = `JEP3-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 11)
      .toUpperCase()}`;

    const paymentDeadline = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 jam

    const registrationData = {
      registrationId,
      name,
      whatsapp: cleanWhatsapp,
      email: email.toLowerCase().trim(),
      location,
      tier: tier.id,
      tierName: tier.name,
      tierPrice: tier.price,
      businessName: body.businessName ? String(body.businessName).trim() : null,
      businessType: body.businessType ? String(body.businessType).trim() : null,
      village: body.village ? String(body.village).trim() : null,
      district: body.district ? String(body.district).trim() : null,
      province: body.province ? String(body.province).trim() : null,
      description: body.description ? String(body.description).trim() : null,
      projectedIncome:
        typeof body.projectedIncome === 'number' && !isNaN(body.projectedIncome)
          ? Math.round(body.projectedIncome)
          : null,
      source: body.source === 'prelaunch' ? 'prelaunch' : 'website',
      registrationTime,
      registrationDate,
      status: 'pending_payment',
      paymentDeadline: paymentDeadline.toISOString(),
    };

    // Simpan ke database (Prisma + SQLite). Jika DB tidak tersedia,
    // pendaftaran tetap diterima dan ID tetap dikembalikan.
    let persisted = false;
    try {
      const { registrationTime: _t, registrationDate: _d, ...dbData } = registrationData;
      await db.registration.create({ data: dbData });
      persisted = true;
    } catch (dbError) {
      console.error('DB persist failed, registration kept in log only:', dbError);
    }

    console.log('=== NEW REGISTRATION ===');
    console.log(JSON.stringify(registrationData, null, 2));
    console.log('========================');

    return NextResponse.json(
      {
        success: true,
        persisted,
        message: 'Pendaftaran berhasil! Tim kami akan menghubungi Anda segera.',
        data: {
          registrationId: registrationData.registrationId,
          name: registrationData.name,
          tierName: registrationData.tierName,
          tierPrice: registrationData.tierPrice,
          status: registrationData.status,
          paymentDeadline: registrationData.paymentDeadline,
          registrationDate: registrationData.registrationDate,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan server. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
