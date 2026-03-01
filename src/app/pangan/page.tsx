import React, { useMemo, useState } from "react";

/**
 * PanganMergedPreview
 * - Canvas preview component (single-file)
 * - Fixes: unterminated template (CSS template literal was cut off)
 * - RFQ uses React state (no DOM queries)
 */
export default function PanganMergedPreview() {
  const BRAND = {
    primary: "#0ea5a4",
    primary2: "#16a34a",
    ink: "#0b1220",
    muted: "#94a3b8",
    surface: "rgba(255,255,255,.06)",
    border: "rgba(148,163,184,.22)",
    glow: "rgba(14,165,164,.28)",
  } as const;

  const nav = [
    { id: "pain", label: "Masalah" },
    { id: "solution", label: "Solusi" },
    { id: "zoning", label: "Zonasi" },
    { id: "how", label: "Cara Kerja" },
    { id: "roadmap", label: "Roadmap" },
    { id: "moats", label: "Super‑Ideas" },
    { id: "kdmp", label: "KDMP" },
    { id: "gov", label: "Governance" },
    { id: "faq", label: "FAQ" },
  ] as const;

  const painPoints = [
    {
      title: "173 kabupaten terisolasi",
      desc: "Masih terputus dari pasar ekspor; potensi besar belum terkoneksi buyer.",
      tag: "Akses pasar",
    },
    {
      title: "17 juta petani tidak terbankir",
      desc: "Akses modal & layanan keuangan formal rendah; transaksi lambat dan mahal.",
      tag: "Fintech",
    },
    {
      title: "40% hasil panen terbuang",
      desc: "Cold chain & penyimpanan belum memadai; post-harvest loss tinggi.",
      tag: "Cold chain",
    },
    {
      title: "5–15 perantara memakan margin",
      desc: "Rantai pasok panjang menekan harga jual; margin produsen terkikis.",
      tag: "Supply chain",
    },
  ] as const;

  const solutions = [
    {
      title: "Marketplace Zonasi Agri (Phase 1)",
      desc: "Petani/koperasi upload listing; buyer matching bertahap (nasional → global).",
      tag: "Quick win",
    },
    {
      title: "Agregasi Ekspor Kolektif (Phase 2)",
      desc: "Volume pooling: koperasi/BUMDes mengumpulkan komoditas untuk capai MOQ & negosiasi harga.",
      tag: "Scale",
    },
    {
      title: "Cold Chain Tracking (Phase 2)",
      desc: "Monitoring suhu & jejak perjalanan (farm → hub → port) untuk kualitas & klaim mutu.",
      tag: "Quality",
    },
    {
      title: "IoT Monitoring Lahan (Phase 2)",
      desc: "Data cuaca/kelembaban/tanah untuk prediksi panen dan rekomendasi budidaya.",
      tag: "Data",
    },
    {
      title: "Export Ready Certificate (Phase 3)",
      desc: "Skor kepatuhan & kelengkapan data untuk ekspor; audit trail transparan.",
      tag: "Compliance",
    },
    {
      title: "Carbon Credits (Phase 3)",
      desc: "Monetisasi praktik pertanian berkelanjutan berbasis jejak data (traceable).",
      tag: "Sustainability",
    },
  ] as const;

  const commodityZones = [
    {
      zone: "Zona Agri (Hulu)",
      jenis: "Bahan mentah",
      contoh: "Kopi, coklat, rempah, vanili, beras",
      target: "Ekspor global",
    },
    {
      zone: "Zona Agri (Olahan)",
      jenis: "Nilai tambah",
      contoh: "Kopi roasted, coklat bar, minyak kelapa",
      target: "B2B & B2C",
    },
    {
      zone: "Zona Perikanan",
      jenis: "Laut & darat",
      contoh: "Ikan, udang, rumput laut",
      target: "Jepang, Korea, EU",
    },
    {
      zone: "Zona Peternakan",
      jenis: "Hasil ternak",
      contoh: "Madu, telur organik, susu segar",
      target: "Domestik & ASEAN",
    },
  ] as const;

  type PhaseId = "Phase 1" | "Phase 2" | "Phase 3";
  type RoadItem = {
    phase: PhaseId;
    title: string;
    desc: string;
    bullets: string[];
  };

  const roadmap: RoadItem[] = [
    {
      phase: "Phase 1",
      title: "Onboarding & listing (Survival Cashflow)",
      desc: "Buka pintu: produsen mulai listing, koperasi/BUMDes mulai agregasi, buyer mulai melihat katalog terzonasi.",
      bullets: [
        "Basic listing & direktori produsen (desa/kecamatan/kabupaten).",
        "Katalog komoditas unggulan per wilayah (zonasi).",
        "Alur RFQ (minta penawaran) + kurasi awal.",
      ],
    },
    {
      phase: "Phase 2",
      title: "Operasional supply chain (Cold chain + agregasi)",
      desc: "Naik kelas: volume pooling, standar pasca panen, dan logistik terukur untuk menurunkan loss & menaikkan harga.",
      bullets: [
        "Hub agregasi: grading, packing, & konsolidasi volume.",
        "Cold chain monitoring untuk komoditas sensitif.",
        "Demand forecasting per wilayah untuk rencana tanam.",
      ],
    },
    {
      phase: "Phase 3",
      title: "Ekspor‑ready & monetisasi data (Compliance + carbon)",
      desc: "Puncak: sertifikasi berbasis data, rekam jejak transparan, dan monetisasi sustainability.",
      bullets: [
        "Export‑ready score & dokumentasi ekspor lebih rapi.",
        "Audit trail & trust score produsen/komoditas.",
        "Carbon passport → carbon credits (bila siap eksekusi).",
      ],
    },
  ];

  const [activePhase, setActivePhase] = useState<"All" | PhaseId>("All");
  const filteredRoadmap = useMemo(() => {
    if (activePhase === "All") return roadmap;
    return roadmap.filter((r) => r.phase === activePhase);
  }, [activePhase]);

  const superIdeas = [
    {
      title: "JE‑P3 Trust Score (0–100)",
      desc: "Skor kredibilitas berbasis data & audit trail untuk meningkatkan konversi buyer B2B.",
    },
    {
      title: "Smart RFQ + AI Buyer Matching",
      desc: "Buyer input spesifikasi → sistem merekomendasikan produsen, kapasitas, dan jalur logistik termurah/teraman.",
    },
    {
      title: "Farmer Token (Non‑Transferable)",
      desc: "Identitas reputasi produsen yang tidak bisa dipindahtangankan; mengunci trust & rekam performa.",
    },
    {
      title: "Export Ready Certificate",
      desc: "Sertifikat kesiapan ekspor auto‑generated dari data: mutu, traceability, packaging, dokumen.",
    },
    {
      title: "Cold Chain SLA + Klaim Mutu",
      desc: "Suhu tersimpan sebagai bukti; klaim mutu lebih cepat dan transparan.",
    },
    {
      title: "Carbon Passport",
      desc: "Jejak emisi per komoditas/desa untuk membuka kanal carbon market saat siap.",
    },
  ] as const;

  const kdmpCards = [
    {
      title: "Kios Pengadaan Sembako",
      desc: "Mendekatkan supply ke desa + pricing lebih rapi (anti permainan harga).",
    },
    {
      title: "Pergudangan / Cold Storage",
      desc: "Backbone fisik untuk menekan post‑harvest loss, menjaga kualitas, dan memenuhi SLA buyer.",
    },
    {
      title: "Sarana Logistik Desa",
      desc: "Distribusi masuk‑keluar desa: pengiriman, tracking, dan konsolidasi muatan.",
    },
  ] as const;

  const faq = [
    {
      q: "Siapa yang cocok mulai dari Tier Gratis?",
      a: "Petani/pekebun yang ingin mulai terlihat di ekosistem, rapikan listing dasar, dan belajar workflow digital.",
    },
    {
      q: "Kapan bisa mulai upload produk & ikut agregasi?",
      a: "Untuk operasional listing serius dan agregasi, jalurnya via koperasi/BUMDes/pengusaha (tier operasional).",
    },
    {
      q: "Kenapa fokus pangan dulu?",
      a: "Karena dampaknya paling cepat: loss turun, rantai pasok memendek, dan jadi anchor demand untuk logistik & pembiayaan mikro.",
    },
  ] as const;

  const SectionTitle = ({
    eyebrow,
    title,
    desc,
  }: {
    eyebrow?: string;
    title: string;
    desc?: string;
  }) => (
    <div className="secTitle">
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      <h2 className="h2">{title}</h2>
      {desc ? <p className="p">{desc}</p> : null}
    </div>
  );

  const Pill = ({ children }: { children: React.ReactNode }) => (
    <span className="pill">{children}</span>
  );

  // RFQ state
  const [rfqKom, setRfqKom] = useState<string>("");
  const [rfqVol, setRfqVol] = useState<string>("");
  const [rfqLoc, setRfqLoc] = useState<string>("");
  const [rfqWa, setRfqWa] = useState<string>("");

  const normalizePhoneDigits = (raw: string) => raw.replace(/\D/g, "");

  const buildWhatsAppUrl = (phoneDigits: string, message: string) => {
    const msg = encodeURIComponent(message);
    return phoneDigits
      ? `https://wa.me/${phoneDigits}?text=${msg}`
      : `https://wa.me/?text=${msg}`;
  };

  // Self-tests (dev only). Added more cases per instruction.
  try {
    // @ts-expect-error: process may not exist in some sandboxes
    const isDev = typeof process !== "undefined" &&
      process?.env?.NODE_ENV !== "production";
    if (isDev) {
      console.assert(
        buildWhatsAppUrl("", "hi").startsWith("https://wa.me/?text="),
        "wa URL without phone should use /?text="
      );
      console.assert(
        buildWhatsAppUrl("628123", "A\nB").includes("text=A%0AB"),
        "message should encode newlines as %0A"
      );
      console.assert(
        normalizePhoneDigits("+62 812-34") === "6281234",
        "normalize phone should keep digits only"
      );
      console.assert(
        normalizePhoneDigits("0812 999") === "0812999",
        "normalize should preserve leading 0 (digits only)"
      );
      console.assert(
        buildWhatsAppUrl("62812", "hello world").includes("text=hello%20world"),
        "spaces should be URL-encoded"
      );
    }
  } catch {
    // ignore
  }

  const onSendRfq = () => {
    const phone = normalizePhoneDigits(rfqWa);
    const message =
      `Halo JE-P3, saya ingin RFQ.\n` +
      `Komoditas: ${rfqKom || "-"}\n` +
      `Volume: ${rfqVol || "-"}\n` +
      `Tujuan: ${rfqLoc || "-"}\n` +
      `(Info tambahan: ...)`;

    const url = buildWhatsAppUrl(phone, message);
    window.open(url, "_blank");
  };

  return (
    <main className="page">
      {/* Top nav */}
      <div className="topNav">
        <div className="container topNavInner">
          <div className="brand">
            <span className="dot" />
            <span>Ekosistem • Pangan</span>
          </div>
          <div className="navLinks">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="navA">
                {n.label}
              </a>
            ))}
            <a className="navBtn" href="#cta">
              Daftar
            </a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="heroGrid">
            <div>
              <div className="kicker">
                <span className="kDot" />
                Pangan Digital — dari sawah ke pasar global
              </div>

              <h1 className="h1">
                Potong rantai pasok. Naikkan margin produsen. Bangun trust buyer.
              </h1>

              <p className="lead">
                Marketplace terzonasi + agregasi volume + cold chain tracking → jalur tercepat
                membuat komoditas desa menjadi bankable, repeat‑order, dan siap ekspor.
              </p>

              <div className="ctaRow">
                <a className="btnPrimary" href="#cta">
                  Daftar Sekarang
                </a>
                <a className="btnGhost" href="#roadmap">
                  Lihat Roadmap
                </a>
              </div>

              <div className="heroBadges">
                <Pill>🌾 Desa‑first</Pill>
                <Pill>🧊 Cold chain</Pill>
                <Pill>🌍 Buyer global</Pill>
                <Pill>🧾 Compliance</Pill>
              </div>
            </div>

            <div className="heroPanel">
              <div className="panelTop">
                <div className="panelTitle">✨ Target Outcome (Ringkas)</div>
                <div className="panelNote">
                  Fokus: loss turun, share harga produsen naik, transaksi makin cepat.
                </div>
              </div>

              <div className="metricGrid">
                <div className="metric">
                  <div className="metricLabel">Post‑harvest loss</div>
                  <div className="metricValue">↓ signifikan</div>
                  <div className="metricHelp">Cold chain + SOP pasca panen.</div>
                </div>
                <div className="metric">
                  <div className="metricLabel">Rantai pasok</div>
                  <div className="metricValue">Lebih pendek</div>
                  <div className="metricHelp">Agregasi + buyer matching.</div>
                </div>
                <div className="metric">
                  <div className="metricLabel">Akses pasar</div>
                  <div className="metricValue">Lebih luas</div>
                  <div className="metricHelp">Zonasi nasional → global.</div>
                </div>
                <div className="metric">
                  <div className="metricLabel">Trust buyer</div>
                  <div className="metricValue">Naik</div>
                  <div className="metricHelp">Traceability & skor.</div>
                </div>
              </div>

              <div className="panelDivider" />

              <div className="panelCtas">
                <a className="btnMini" href="#cta">
                  Mulai dari Tier Gratis (Petani)
                </a>
                <a className="btnMini2" href="#cta">
                  Tier Koperasi/BUMDes (Upload Produk)
                </a>

                {/* Mini RFQ */}
                <div className="rfq">
                  <div className="rfqTitle">Mini RFQ (Buyer) — 30 detik</div>
                  <div className="rfqGrid">
                    <input
                      className="rfqIn"
                      value={rfqKom}
                      onChange={(e) => setRfqKom(e.target.value)}
                      placeholder="Komoditas (contoh: kopi arabika)"
                    />
                    <input
                      className="rfqIn"
                      value={rfqVol}
                      onChange={(e) => setRfqVol(e.target.value)}
                      placeholder="Volume (contoh: 2 ton / 1 kontainer)"
                    />
                    <input
                      className="rfqIn"
                      value={rfqLoc}
                      onChange={(e) => setRfqLoc(e.target.value)}
                      placeholder="Tujuan / Kota"
                    />
                    <input
                      className="rfqIn"
                      value={rfqWa}
                      onChange={(e) => setRfqWa(e.target.value)}
                      placeholder="No. WhatsApp (contoh: 62812xxxx)"
                      inputMode="tel"
                    />
                  </div>
                  <button type="button" className="rfqBtn" onClick={onSendRfq}>
                    Kirim RFQ via WhatsApp
                  </button>
                  <div className="rfqNote">
                    Buyer bisa mulai dari RFQ dulu—tim/mitra follow‑up & bantu kurasi.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain */}
      <section id="pain" className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Masalah inti"
            title="Kenapa pangan jadi prioritas #1?"
            desc="Pangan adalah core value chain: dampaknya paling cepat terasa saat rantai pasok dipendekkan dan kualitas dijaga."
          />

          <div className="grid4">
            {painPoints.map((c) => (
              <div key={c.title} className="card">
                <div className="cardTop">
                  <span className="tag">{c.tag}</span>
                  <span className="miniBadge">🛡️</span>
                </div>
                <div className="cardTitle">{c.title}</div>
                <div className="cardDesc">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solution" className="section soft">
        <div className="container">
          <SectionTitle
            eyebrow="Solusi end‑to‑end"
            title="Solusi JE‑P3 untuk Ekosistem Pangan"
            desc="Start cepat (Phase 1), lalu scale operasional (Phase 2), lalu compliance & monetisasi data (Phase 3)."
          />

          <div className="grid3">
            {solutions.map((c) => (
              <div key={c.title} className="card cardGlow">
                <div className="cardTop">
                  <span className="tag tag2">{c.tag}</span>
                  <span className="miniBadge">✨</span>
                </div>
                <div className="cardTitle">{c.title}</div>
                <div className="cardDesc">{c.desc}</div>
              </div>
            ))}
          </div>

          <div className="noteBox">
            <div className="noteTitle">Catatan arsitektur</div>
            <div className="noteText">
              Halaman ini adalah front‑door narasi. Eksekusi operasional (SOP, transaksi,
              agregasi, logistik) harus dijalankan oleh unit eksekutor dengan governance
              yang rapi.
            </div>
          </div>
        </div>
      </section>

      {/* Zoning */}
      <section id="zoning" className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Zonasi komoditas"
            title="Zona Pangan: dari hulu sampai hilir"
            desc="Zonasi mempercepat buyer menemukan produsen, dan membantu desa fokus pada komoditas unggulan yang paling bankable."
          />

          <div className="tableWrap" role="region" aria-label="Tabel zonasi komoditas">
            <table className="table">
              <thead>
                <tr>
                  <th>Zona</th>
                  <th>Jenis</th>
                  <th>Contoh</th>
                  <th>Target pasar</th>
                </tr>
              </thead>
              <tbody>
                {commodityZones.map((r) => (
                  <tr key={r.zone}>
                    <td className="tdStrong">{r.zone}</td>
                    <td>{r.jenis}</td>
                    <td>{r.contoh}</td>
                    <td>{r.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="miniCtas">
            <a className="btnGhost" href="#cta">
              Saya Petani/Pekebun (Mulai Gratis)
            </a>
            <a className="btnPrimary" href="#cta">
              Saya Koperasi/BUMDes (Mulai Upload)
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="section soft">
        <div className="container">
          <SectionTitle
            eyebrow="Cara kerja"
            title="Alur praktis: dari desa sampai buyer"
            desc="Ringkas, bisa dijalankan sekarang, dan scalable."
          />

          <div className="steps">
            {[
              {
                no: 1,
                t: "Daftar & aktifkan identitas",
                d: "Petani mulai gratis; koperasi/BUMDes pilih tier operasional untuk upload & agregasi.",
              },
              {
                no: 2,
                t: "Pilih zona & komoditas unggulan",
                d: "Produk masuk katalog terzonasi agar buyer cepat menemukan sesuai kebutuhan.",
              },
              {
                no: 3,
                t: "Kurasi kualitas & kesiapan",
                d: "Standar data (foto, grade, asal) untuk membangun trust (bertahap).",
              },
              {
                no: 4,
                t: "Agregasi volume + pengiriman",
                d: "Konsolidasi pasokan; cold chain diprioritaskan untuk komoditas sensitif.",
              },
              {
                no: 5,
                t: "Scale: ekspor kolektif",
                d: "MOQ terpenuhi, margin naik, buyer repeat order karena kualitas konsisten.",
              },
            ].map((s) => (
              <div key={s.no} className="step">
                <div className="stepNo">{s.no}</div>
                <div>
                  <div className="stepTitle">{s.t}</div>
                  <div className="stepDesc">{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Roadmap eksekusi"
            title="Phase‑by‑phase (biar semua orang paham urutannya)"
            desc="Eksekusi yang menang: bertahap, terukur, dan bisa dipertanggungjawabkan."
          />

          <div className="phaseTabs" role="tablist" aria-label="Filter roadmap">
            {(["All", "Phase 1", "Phase 2", "Phase 3"] as const).map((p) => (
              <button
                key={p}
                type="button"
                className={p === activePhase ? "tab tabOn" : "tab"}
                onClick={() => setActivePhase(p)}
                role="tab"
                aria-selected={p === activePhase}
              >
                {p === "All" ? "Semua" : p}
              </button>
            ))}
          </div>

          <div className="roadmap">
            {filteredRoadmap.map((r) => (
              <div key={r.phase} className="roadCard">
                <div className="roadTop">
                  <span className="phase">{r.phase}</span>
                  <span className="phaseLine" />
                </div>
                <div className="roadTitle">{r.title}</div>
                <div className="roadDesc">{r.desc}</div>
                <ul className="bullets">
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="miniHint">
            💡 Tips: mulai dari <b>Phase 1</b> untuk cashflow (listing + RFQ), lalu naik
            ke <b>Phase 2</b> untuk menjaga kualitas (hub + cold chain).
          </div>
        </div>
      </section>

      {/* Super ideas */}
      <section id="moats" className="section soft">
        <div className="container">
          <SectionTitle
            eyebrow="Differentiators"
            title="Super‑Ideas (yang bikin ini punya moats)"
            desc="Trust layer + physical backbone + compliance = buyer berani commit volume."
          />

          <div className="grid3">
            {superIdeas.map((s) => (
              <div key={s.title} className="card cardGlow">
                <div className="cardTop">
                  <span className="tag tag2">Moat</span>
                  <span className="miniBadge">🧠</span>
                </div>
                <div className="cardTitle">{s.title}</div>
                <div className="cardDesc">{s.desc}</div>
              </div>
            ))}
          </div>

          <div className="noteBox">
            <div className="noteTitle">Moat statement (untuk pitch)</div>
            <div className="noteText">
              “Bukan marketplace biasa — kita membangun trust layer (score, audit trail) +
              physical backbone (cold chain/logistik) sehingga transaksi pangan skala besar
              jadi aman, bankable, dan repeatable.”
            </div>
          </div>
        </div>
      </section>

      {/* KDMP */}
      <section id="kdmp" className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Alignment KDMP"
            title="KDMP sebagai backbone fisik desa"
            desc="Ketika unit cold storage + logistik KDMP berjalan, Pangan JE‑P3 punya eksekusi lapangan yang kuat untuk menjaga kualitas & SLA buyer."
          />

          <div className="govGrid">
            {kdmpCards.map((k) => (
              <div key={k.title} className="gov">
                <div className="govTitle">{k.title}</div>
                <div className="govDesc">{k.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance */}
      <section id="gov" className="section soft">
        <div className="container">
          <SectionTitle
            eyebrow="Governance yang rapi"
            title="Batas peran (anti‑bentrok) — supaya ekosistem aman tumbuh"
            desc="Memisahkan orkestrasi (narasi, standardisasi) dari eksekusi (operasional) menjaga trust publik & mitra."
          />

          <div className="govGrid">
            {[
              {
                t: "JE‑P3 (pppbisnis.com)",
                d: "Fokus why & where: narasi, standardisasi, kurasi jejaring, brand, orkestrasi lintas wilayah.",
              },
              {
                t: "KNMP (eksekutor operasional)",
                d: "Fokus how & run: operasional lapangan, unit usaha, SOP, transaksi, agregasi, logistik.",
              },
              {
                t: "Portal Pendaftaran",
                d: "CTA diarahkan ke pendaftaran agar journey jelas: daftar → aktif → eksekusi sesuai tier.",
              },
            ].map((g) => (
              <div key={g.t} className="gov">
                <div className="govTitle">{g.t}</div>
                <div className="govDesc">{g.d}</div>
              </div>
            ))}
          </div>

          <div className="miniCtas">
            <a className="btnPrimary" href="#cta">
              Daftar & Mulai Eksekusi
            </a>
            <a className="btnGhost" href="#zoning">
              Lihat Zonasi
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <div className="container">
          <SectionTitle
            eyebrow="FAQ"
            title="Pertanyaan yang paling sering muncul"
            desc="Jawaban tegas supaya trust tidak bocor."
          />

          <div className="faq">
            {faq.map((f) => (
              <details key={f.q} className="qa">
                <summary>{f.q}</summary>
                <div className="qaBody">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta" className="finalCta">
        <div className="container">
          <div className="finalBox">
            <div>
              <div className="finalTitle">
                Siap jadikan komoditas desa Anda bankable dan siap pasar?
              </div>
              <div className="finalDesc">
                Mulai sederhana: daftar → pilih zona → rapikan listing → bergerak ke agregasi
                → buyer matching → scale.
              </div>
            </div>
            <div className="finalBtns">
              <a className="btnPrimary" href="#">
                Daftar Sekarang
              </a>
              <a className="btnGhost" href="#roadmap">
                Baca Roadmap
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footInner">
          <div className="footText">
            © {new Date().getFullYear()} JE‑P3 • Ekosistem Pangan Digital
          </div>
          <div className="footLinks">
            <a className="footA" href="#">
              Portal Utama
            </a>
            <a className="footB" href="#cta">
              Daftar
            </a>
          </div>
        </div>
      </footer>

      {/* IMPORTANT: keep this CSS template literal COMPLETE and closed */}
      <style>{`
        :root { color-scheme: light; }
        * { box-sizing: border-box; }
        .page {
          background:
            radial-gradient(900px 380px at 20% 0%, rgba(22,163,74,.14), transparent 62%),
            radial-gradient(900px 420px at 85% 6%, rgba(14,165,164,.12), transparent 60%),
            linear-gradient(180deg, #ffffff 0%, #fbfffb 42%, #f6fff7 100%);
          min-height: 100vh;
          color: #0b1220;
          padding-bottom: 24px;
        }
        .container { width: min(1120px, calc(100% - 40px)); margin: 0 auto; }

        .topNav {
          position: sticky; top: 0; z-index: 50;
          border-bottom: 1px solid rgba(15, 23, 42, .08);
          backdrop-filter: blur(10px);
          background: rgba(255,255,255,.78);
        }
        .topNavInner { display: flex; align-items: center; justify-content: space-between; padding: 10px 0; gap: 12px; }
        .brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 900; letter-spacing: -.01em; }
        .dot {
          width: 10px; height: 10px; border-radius: 999px;
          background: linear-gradient(90deg, ${BRAND.primary}, ${BRAND.primary2});
          box-shadow: 0 0 0 5px rgba(22,163,74,.10);
        }
        .navLinks { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; justify-content: flex-end; }
        .navA {
          text-decoration: none; color: rgba(15, 23, 42, .82);
          font-size: 12px; padding: 7px 10px; border-radius: 999px;
          border: 1px solid rgba(15, 23, 42, .10);
          background: rgba(255,255,255,.7);
        }
        .navA:hover { border-color: rgba(22,163,74,.35); }
        .navBtn {
          text-decoration: none; color: white; font-size: 12px; font-weight: 900;
          padding: 8px 12px; border-radius: 999px;
          background: linear-gradient(90deg, ${BRAND.primary}, ${BRAND.primary2});
          border: 1px solid rgba(2,6,23,.10);
          box-shadow: 0 10px 24px rgba(22,163,74,.18);
        }

        .hero { padding: 52px 0 28px; }
        .heroGrid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 28px; align-items: start; }
        @media (max-width: 980px) {
          .heroGrid { grid-template-columns: 1fr; }
          .navLinks { display: none; }
        }

        .kicker {
          display: inline-flex; align-items: center; gap: 10px; padding: 8px 12px;
          border: 1px solid rgba(15,23,42,.10); border-radius: 999px;
          background: rgba(255,255,255,.85);
          color: rgba(15,23,42,.74); font-size: 13px;
        }
        .kDot {
          width: 8px; height: 8px; border-radius: 999px;
          background: linear-gradient(90deg, ${BRAND.primary}, ${BRAND.primary2});
          box-shadow: 0 0 0 5px rgba(22,163,74,.10);
        }
        .h1 { margin: 14px 0 10px; font-size: 44px; line-height: 1.08; letter-spacing: -0.02em; }
        @media (max-width: 640px) { .h1 { font-size: 34px; } }
        .lead { margin: 0; color: rgba(15,23,42,.72); font-size: 16px; line-height: 1.6; max-width: 62ch; }

        .ctaRow { display: flex; gap: 12px; margin-top: 18px; flex-wrap: wrap; }
        .btnPrimary {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 12px 16px; border-radius: 12px;
          background: linear-gradient(90deg, ${BRAND.primary}, ${BRAND.primary2});
          color: white; text-decoration: none; font-weight: 900;
          border: 1px solid rgba(2,6,23,.08);
          box-shadow: 0 12px 28px rgba(22,163,74,.18);
        }
        .btnGhost {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 12px 16px; border-radius: 12px;
          background: rgba(255,255,255,.82);
          color: rgba(15,23,42,.86);
          text-decoration: none; font-weight: 850;
          border: 1px solid rgba(15,23,42,.10);
        }
        .heroBadges { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px; }
        .pill {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 10px; border-radius: 999px;
          border: 1px solid rgba(15,23,42,.10);
          background: rgba(255,255,255,.85);
          color: rgba(15,23,42,.82);
          font-size: 13px;
        }

        .heroPanel {
          border: 1px solid rgba(15,23,42,.10);
          border-radius: 16px;
          background: rgba(255,255,255,.88);
          overflow: hidden;
          box-shadow: 0 18px 40px rgba(2,6,23,.06);
        }
        .panelTop {
          padding: 16px;
          border-bottom: 1px solid rgba(15,23,42,.08);
          background: linear-gradient(180deg, rgba(22,163,74,.10), rgba(255,255,255,.85));
        }
        .panelTitle { font-weight: 950; letter-spacing: -0.01em; }
        .panelNote { margin-top: 6px; color: rgba(15,23,42,.68); font-size: 13px; line-height: 1.5; }
        .metricGrid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 16px; }
        .metric {
          border: 1px solid rgba(15,23,42,.10);
          border-radius: 14px;
          background: rgba(255,255,255,.9);
          padding: 12px;
        }
        .metricLabel { color: rgba(15,23,42,.62); font-size: 12px; }
        .metricValue { margin-top: 6px; font-size: 16px; font-weight: 950; }
        .metricHelp { margin-top: 6px; color: rgba(15,23,42,.62); font-size: 12px; line-height: 1.5; }
        .panelDivider { border-top: 1px solid rgba(15,23,42,.08); }
        .panelCtas { padding: 14px 16px; display: grid; grid-template-columns: 1fr; gap: 10px; }
        .btnMini, .btnMini2 {
          display: inline-flex; justify-content: center; text-decoration: none; border-radius: 12px;
          padding: 10px 12px; font-weight: 900; font-size: 13px;
        }
        .btnMini { background: rgba(255,255,255,.9); border: 1px solid rgba(15,23,42,.10); color: rgba(15,23,42,.86); }
        .btnMini2 { background: rgba(22,163,74,.12); border: 1px solid rgba(22,163,74,.22); color: rgba(15,23,42,.88); }

        .rfq {
          margin-top: 8px;
          border: 1px dashed rgba(22,163,74,.35);
          border-radius: 14px;
          background: rgba(240, 253, 244, .65);
          padding: 12px;
        }
        .rfqTitle { font-weight: 950; font-size: 13px; margin-bottom: 8px; }
        .rfqGrid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        @media (max-width: 520px) { .rfqGrid { grid-template-columns: 1fr; } }
        .rfqIn {
          width: 100%;
          padding: 10px 10px;
          border-radius: 12px;
          border: 1px solid rgba(15,23,42,.12);
          background: rgba(255,255,255,.92);
          color: rgba(15,23,42,.92);
          font-size: 13px;
          outline: none;
        }
        .rfqIn:focus {
          border-color: rgba(22,163,74,.45);
          box-shadow: 0 0 0 4px rgba(22,163,74,.12);
        }
        .rfqBtn {
          margin-top: 10px;
          width: 100%;
          border: 0;
          border-radius: 12px;
          padding: 10px 12px;
          font-weight: 950;
          cursor: pointer;
          background: linear-gradient(90deg, ${BRAND.primary}, ${BRAND.primary2});
          color: white;
          box-shadow: 0 10px 22px rgba(22,163,74,.18);
        }
        .rfqNote { margin-top: 8px; color: rgba(15,23,42,.66); font-size: 12px; line-height: 1.45; }

        .section { padding: 46px 0; }
        .soft {
          background: rgba(22,163,74,.04);
          border-top: 1px solid rgba(15,23,42,.06);
          border-bottom: 1px solid rgba(15,23,42,.06);
        }
        .secTitle { margin-bottom: 18px; }
        .eyebrow { color: rgba(15,23,42,.62); font-size: 12px; text-transform: uppercase; letter-spacing: .16em; }
        .h2 { margin: 8px 0 8px; font-size: 26px; letter-spacing: -0.02em; }
        .p { margin: 0; color: rgba(15,23,42,.68); line-height: 1.6; max-width: 80ch; }

        .grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
        @media (max-width: 980px) { .grid4 { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 520px) { .grid4 { grid-template-columns: 1fr; } }

        .grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        @media (max-width: 980px) { .grid3 { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 520px) { .grid3 { grid-template-columns: 1fr; } }

        .card {
          border: 1px solid rgba(15,23,42,.10);
          border-radius: 16px;
          background: rgba(255,255,255,.92);
          padding: 14px;
          box-shadow: 0 14px 30px rgba(2,6,23,.05);
        }
        .cardGlow {
          background: linear-gradient(180deg, rgba(240,253,244,.85), rgba(255,255,255,.92));
          border-color: rgba(22,163,74,.22);
        }
        .cardTop { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
        .tag {
          font-size: 12px; padding: 6px 10px; border-radius: 999px;
          background: rgba(255,255,255,.9);
          border: 1px solid rgba(15,23,42,.10);
          color: rgba(15,23,42,.72);
        }
        .tag2 { background: rgba(22,163,74,.12); border-color: rgba(22,163,74,.25); }
        .miniBadge {
          width: 34px; height: 34px; border-radius: 12px;
          display: inline-flex; align-items: center; justify-content: center;
          border: 1px solid rgba(15,23,42,.10);
          background: rgba(255,255,255,.9);
        }
        .cardTitle { font-weight: 950; letter-spacing: -0.01em; margin-bottom: 6px; }
        .cardDesc { color: rgba(15,23,42,.68); line-height: 1.55; font-size: 14px; }

        .noteBox {
          margin-top: 14px;
          border: 1px dashed rgba(22,163,74,.30);
          border-radius: 16px;
          padding: 14px;
          background: rgba(240,253,244,.55);
        }
        .noteTitle { font-weight: 950; margin-bottom: 6px; }
        .noteText { color: rgba(15,23,42,.70); line-height: 1.55; font-size: 14px; }

        .tableWrap { border: 1px solid rgba(15,23,42,.10); border-radius: 16px; overflow: hidden; background: rgba(255,255,255,.92); }
        .table { width: 100%; border-collapse: collapse; }
        th, td { padding: 12px 12px; border-bottom: 1px solid rgba(15,23,42,.08); vertical-align: top; }
        th {
          text-align: left; font-size: 12px; letter-spacing: .12em; text-transform: uppercase;
          color: rgba(15,23,42,.68);
          background: rgba(240,253,244,.70);
        }
        tr:last-child td { border-bottom: 0; }
        .tdStrong { font-weight: 950; }

        .miniCtas { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 14px; }

        .steps { display: grid; gap: 10px; }
        .step {
          display: grid; grid-template-columns: 40px 1fr; gap: 12px;
          border: 1px solid rgba(15,23,42,.10);
          border-radius: 16px;
          background: rgba(255,255,255,.92);
          padding: 12px;
        }
        .stepNo {
          width: 40px; height: 40px; border-radius: 14px;
          background: rgba(22,163,74,.12);
          border: 1px solid rgba(22,163,74,.22);
          display: flex; align-items: center; justify-content: center;
          font-weight: 950;
        }
        .stepTitle { font-weight: 950; margin-bottom: 4px; }
        .stepDesc { color: rgba(15,23,42,.70); line-height: 1.55; font-size: 14px; }

        .phaseTabs { display: flex; gap: 8px; flex-wrap: wrap; margin: 10px 0 14px; }
        .tab {
          border: 1px solid rgba(15,23,42,.10);
          background: rgba(255,255,255,.92);
          border-radius: 999px;
          padding: 8px 12px;
          font-size: 12px;
          font-weight: 950;
          cursor: pointer;
          color: rgba(15,23,42,.84);
        }
        .tabOn {
          background: rgba(22,163,74,.12);
          border-color: rgba(22,163,74,.28);
          box-shadow: 0 10px 24px rgba(22,163,74,.14);
        }
        .miniHint {
          margin-top: 12px;
          color: rgba(15,23,42,.70);
          font-size: 13px;
          padding: 10px 12px;
          border-radius: 14px;
          background: rgba(240,253,244,.60);
          border: 1px solid rgba(22,163,74,.18);
        }

        .roadmap { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        @media (max-width: 980px) { .roadmap { grid-template-columns: 1fr; } }
        .roadCard { border: 1px solid rgba(15,23,42,.10); border-radius: 16px; background: rgba(255,255,255,.92); padding: 14px; }
        .roadTop { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
        .phase { font-size: 12px; padding: 6px 10px; border-radius: 999px; border: 1px solid rgba(22,163,74,.22); background: rgba(22,163,74,.10); color: rgba(15,23,42,.86); font-weight: 950; }
        .phaseLine { flex: 1; height: 1px; background: rgba(15,23,42,.12); }
        .roadTitle { font-weight: 950; margin-bottom: 6px; }
        .roadDesc { color: rgba(15,23,42,.70); line-height: 1.55; font-size: 14px; margin-bottom: 10px; }
        .bullets { margin: 0; padding-left: 18px; color: rgba(15,23,42,.70); line-height: 1.6; font-size: 14px; }

        .govGrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        @media (max-width: 980px) { .govGrid { grid-template-columns: 1fr; } }
        .gov { border: 1px solid rgba(15,23,42,.10); border-radius: 16px; background: rgba(255,255,255,.92); padding: 14px; }
        .govTitle { font-weight: 950; margin-bottom: 6px; }
        .govDesc { color: rgba(15,23,42,.70); line-height: 1.55; font-size: 14px; }

        .faq { display: grid; gap: 10px; }
        .qa { border: 1px solid rgba(15,23,42,.10); border-radius: 16px; background: rgba(255,255,255,.92); padding: 12px 14px; }
        summary { cursor: pointer; font-weight: 950; list-style: none; color: rgba(15,23,42,.92); }
        summary::-webkit-details-marker { display: none; }
        .qaBody { margin-top: 8px; color: rgba(15,23,42,.70); line-height: 1.6; font-size: 14px; }

        .finalCta { padding: 54px 0 70px; }
        .finalBox {
          border: 1px solid rgba(22,163,74,.25);
          border-radius: 18px;
          background:
            radial-gradient(700px 250px at 20% 0%, rgba(22,163,74,.18), transparent 65%),
            radial-gradient(700px 250px at 80% 20%, rgba(14,165,164,.14), transparent 65%),
            rgba(255,255,255,.92);
          padding: 18px;
          display: flex; gap: 12px; align-items: center; justify-content: space-between; flex-wrap: wrap;
          box-shadow: 0 22px 46px rgba(2,6,23,.06);
        }
        .finalTitle { font-weight: 980; letter-spacing: -0.01em; font-size: 18px; margin-bottom: 6px; }
        .finalDesc { color: rgba(15,23,42,.70); line-height: 1.6; font-size: 14px; max-width: 70ch; }
        .finalBtns { display: flex; gap: 10px; flex-wrap: wrap; }

        .footer { border-top: 1px solid rgba(15,23,42,.08); padding: 26px 0 34px; background: rgba(255,255,255,.72); }
        .footInner { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
        .footText { color: rgba(15,23,42,.64); font-size: 13px; }
        .footLinks { display: flex; gap: 10px; flex-wrap: wrap; }
        .footA { text-decoration: none; color: rgba(15,23,42,.82); font-size: 12px; padding: 8px 10px; border-radius: 999px; border: 1px solid rgba(15,23,42,.10); background: rgba(255,255,255,.9); }
        .footB { text-decoration: none; color: rgba(15,23,42,.88); font-size: 12px; font-weight: 950; padding: 8px 12px; border-radius: 999px; background: rgba(22,163,74,.12); border: 1px solid rgba(22,163,74,.22); }
      `}</style>
    </main>
  );
}
