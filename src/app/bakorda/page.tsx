#text
"use client";

import { useEffect, useRef, useState } from "react";

/* ============================================================
   BAKORDA – Badan Koordinasi Kabupaten / Kota
   JE-P3 • Super-Ekosistem Pengusaha Desa Indonesia
   Color palette: Dark #050e09 · Emerald #16a34a · Lime #4ade80
                  Gold #d4af37 · White · Teal accent #0d9488
   ============================================================ */

function cn(...c: (string | false | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

// ─── animated counter ───────────────────────────────────────
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        let start = 0;
        const step = Math.ceil(to / 80);
        const t = setInterval(() => {
          start = Math.min(start + step, to);
          setVal(start);
          if (start >= to) clearInterval(t);
        }, 18);
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}

// ─── floating orb canvas — green palette ────────────────────
function OrbCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf: number;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const orbs = [
      { x: 0.2, y: 0.3, r: 280, dx: 0.25, dy: 0.18, hue: 145, sat: 80, light: 35 },
      { x: 0.8, y: 0.6, r: 320, dx: -0.2, dy: 0.15, hue: 160, sat: 90, light: 30 },
      { x: 0.5, y: 0.1, r: 200, dx: 0.3, dy: -0.2, hue: 130, sat: 70, light: 40 },
      { x: 0.15, y: 0.8, r: 240, dx: 0.15, dy: -0.25, hue: 175, sat: 85, light: 28 },
      { x: 0.9, y: 0.1, r: 180, dx: -0.3, dy: 0.3, hue: 155, sat: 75, light: 35 },
      { x: 0.6, y: 0.9, r: 260, dx: -0.18, dy: -0.2, hue: 142, sat: 80, light: 32 },
    ].map((o) => ({
      ...o,
      x: o.x * window.innerWidth,
      y: o.y * window.innerHeight,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      orbs.forEach((o) => {
        o.x += o.dx;
        o.y += o.dy;
        if (o.x < -o.r) o.x = canvas.width + o.r;
        if (o.x > canvas.width + o.r) o.x = -o.r;
        if (o.y < -o.r) o.y = canvas.height + o.r;
        if (o.y > canvas.height + o.r) o.y = -o.r;
        const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        g.addColorStop(0, `hsla(${o.hue},${o.sat}%,${o.light}%,0.18)`);
        g.addColorStop(0.5, `hsla(${o.hue},${o.sat}%,${o.light}%,0.07)`);
        g.addColorStop(1, `hsla(${o.hue},${o.sat}%,${o.light}%,0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ mixBlendMode: "screen" }}
    />
  );
}

function GridLines() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        backgroundImage: `
          linear-gradient(rgba(22,163,74,0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(22,163,74,0.06) 1px, transparent 1px)
        `,
        backgroundSize: "72px 72px",
      }}
    />
  );
}

function SectionHeader({ label, title, sub }: { label: string; title: string; sub?: string }) {
  return (
    <div className="mb-14 text-center">
      <span
        className="mb-4 inline-block rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em]"
        style={{ borderColor: "rgba(74,222,128,0.4)", color: "#4ade80", background: "rgba(22,163,74,0.1)" }}
      >
        {label}
      </span>
      <h2
        className="mx-auto max-w-2xl text-3xl font-black uppercase leading-tight tracking-wide md:text-4xl"
        style={{
          fontFamily: "'Cinzel', serif",
          background: "linear-gradient(135deg,#fff 30%,#4ade80 70%,#16a34a 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {title}
      </h2>
      {sub && <p className="mt-4 text-sm leading-relaxed text-white/50">{sub}</p>}
    </div>
  );
}

function Card({ icon, title, role, desc, delay = 0 }: { icon: string; title: string; role: string; desc: string; delay?: number }) {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2"
      style={{
        animationDelay: `${delay}ms`,
        animation: "fadeUp 0.7s both",
        background: "rgba(22,163,74,0.04)",
        border: "1px solid rgba(74,222,128,0.12)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 4px 30px rgba(0,0,0,0.35)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(circle at top left, rgba(74,222,128,0.07), transparent 60%)" }}
      />
      <div className="mb-4 text-3xl">{icon}</div>
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest" style={{ color: "#4ade80" }}>{role}</p>
      <h3 className="mb-3 text-base font-bold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-white/50">{desc}</p>
      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full transition-all duration-500 group-hover:w-full"
        style={{ background: "linear-gradient(90deg,transparent,#4ade80,#16a34a,transparent)" }}
      />
    </div>
  );
}

function TierBadge({ level, name, desc, color, isActive, delay }: { level: string; name: string; desc: string; color: string; isActive?: boolean; delay: number }) {
  return (
    <div
      className="relative flex items-start gap-4 rounded-xl p-5 transition-all duration-300 hover:scale-[1.02]"
      style={{
        animationDelay: `${delay}ms`,
        animation: "fadeUp 0.6s both",
        background: isActive ? "rgba(22,163,74,0.12)" : "rgba(255,255,255,0.02)",
        border: isActive ? "1px solid rgba(74,222,128,0.4)" : `1px solid ${color}25`,
        backdropFilter: "blur(8px)",
        boxShadow: isActive ? "0 0 30px rgba(22,163,74,0.1)" : "none",
      }}
    >
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xs font-black uppercase tracking-wider"
        style={{
          background: isActive ? "rgba(22,163,74,0.25)" : `${color}18`,
          color: isActive ? "#4ade80" : color,
          border: isActive ? "1.5px solid #4ade80" : `1px solid ${color}35`,
        }}
      >
        {level}
      </div>
      <div className="flex-1">
        <div className="mb-1 flex items-center gap-2">
          <p className="font-bold text-white">{name}</p>
          {isActive && (
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
              style={{ background: "rgba(74,222,128,0.2)", color: "#4ade80" }}
            >
              KITA
            </span>
          )}
        </div>
        <p className="text-sm text-white/50">{desc}</p>
      </div>
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 rounded-r-full"
        style={{
          width: 3,
          height: "60%",
          background: isActive ? "#4ade80" : color,
          boxShadow: isActive ? "0 0 16px #4ade80" : `0 0 8px ${color}`,
        }}
      />
    </div>
  );
}

function Stat({ num, label, suffix, delay }: { num: number; label: string; suffix?: string; delay: number }) {
  return (
    <div
      className="rounded-2xl px-8 py-6 text-center"
      style={{
        animationDelay: `${delay}ms`,
        animation: "fadeUp 0.7s both",
        background: "rgba(22,163,74,0.07)",
        border: "1px solid rgba(74,222,128,0.18)",
        backdropFilter: "blur(10px)",
      }}
    >
      <p
        className="text-4xl font-black"
        style={{
          fontFamily: "'Cinzel', serif",
          background: "linear-gradient(135deg,#fff,#4ade80)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        <Counter to={num} suffix={suffix} />
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-white/50">{label}</p>
    </div>
  );
}

// ─── MAIN PAGE ───────────────────────────────────────────────
export default function BakordaPage() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        body{background:#050e09;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;overflow-x:hidden;}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-track{background:#050e09;}
        ::-webkit-scrollbar-thumb{background:linear-gradient(#16a34a,#4ade80);border-radius:99px;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
        @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
        @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-14px);}}
        @keyframes rotateRing{from{transform:rotate(0);}to{transform:rotate(360deg);}}
        @keyframes rotateRingRev{from{transform:rotate(0);}to{transform:rotate(-360deg);}}
        @keyframes pulse-green{0%,100%{box-shadow:0 0 0 0 rgba(74,222,128,0.4);}50%{box-shadow:0 0 0 22px rgba(74,222,128,0);}}
        @keyframes textFlow{0%{background-position:0% center;}100%{background-position:200% center;}}
        @keyframes dotBlink{0%,100%{opacity:1;}50%{opacity:0.2;}}
        .flow-text{
          background:linear-gradient(90deg,#fff 0%,#4ade80 25%,#fff 50%,#86efac 75%,#fff 100%);
          background-size:200%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;
          animation:textFlow 5s linear infinite;
        }
        .glass{background:rgba(22,163,74,0.05);backdrop-filter:blur(20px);border:1px solid rgba(74,222,128,0.15);}
        .section{padding:100px 24px;}
        .container{max-width:1200px;margin:0 auto;}
        .live-dot{width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 8px #4ade80;animation:dotBlink 1.5s ease-in-out infinite;display:inline-block;}
      `}</style>

      <OrbCanvas />
      <GridLines />

      {/* NAV */}
      <nav
        className="fixed left-0 top-0 z-50 w-full transition-all duration-500"
        style={{
          background: scrolled ? "rgba(5,14,9,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(74,222,128,0.12)" : "none",
        }}
      >
        <div className="container flex items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full font-black text-sm"
              style={{ background: "linear-gradient(135deg,#16a34a,#065f46)", fontFamily: "'Cinzel',serif", color: "#fff", boxShadow: "0 0 20px rgba(22,163,74,0.4)" }}
            >
              JE
            </div>
            <div>
              <p className="text-sm font-black uppercase leading-none tracking-widest" style={{ fontFamily: "'Cinzel',serif", color: "#4ade80" }}>JE-P3</p>
              <p className="text-[10px] tracking-widest text-white/40">Bakorda Kab/Kota</p>
            </div>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {["Beranda","Struktur","Bidang","Teritorial","Program"].map((n) => (
              <a key={n} href="#" className="text-sm font-semibold text-white/60 transition-colors"
                onMouseEnter={(e) => (e.currentTarget.style.color = "#4ade80")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
              >{n}</a>
            ))}
          </div>
          <a
            href="#"
            className="rounded-full px-5 py-2 text-sm font-bold uppercase tracking-widest transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg,#16a34a,#065f46)", color: "#fff", boxShadow: "0 4px 20px rgba(22,163,74,0.4)" }}
          >
            Join JE-P3
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center" style={{ paddingTop: 80 }}>
        <div className="pointer-events-none absolute" style={{ width: 700, height: 700, borderRadius: "50%", border: "1px dashed rgba(74,222,128,0.1)", animation: "rotateRing 50s linear infinite" }} />
        <div className="pointer-events-none absolute" style={{ width: 500, height: 500, borderRadius: "50%", border: "1px solid rgba(22,163,74,0.1)", animation: "rotateRingRev 30s linear infinite" }} />
        <div className="pointer-events-none absolute" style={{ width: 320, height: 320, borderRadius: "50%", border: "1px dashed rgba(74,222,128,0.15)", animation: "rotateRing 18s linear infinite" }} />

        <div
          className="mb-6 flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-bold uppercase tracking-[0.25em]"
          style={{ borderColor: "rgba(74,222,128,0.35)", color: "#4ade80", background: "rgba(22,163,74,0.1)", animation: "fadeIn 0.8s both" }}
        >
          <span className="live-dot" />
          Badan Koordinasi Kabupaten / Kota • JE-P3
        </div>

        <h1
          className="flow-text mb-6 max-w-4xl text-6xl font-black uppercase leading-tight md:text-8xl"
          style={{ fontFamily: "'Cinzel',serif", animation: "fadeUp 0.9s 0.2s both", letterSpacing: "0.08em" }}
        >
          BAKORDA
        </h1>

        <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em]" style={{ color: "#4ade80", animation: "fadeUp 0.9s 0.3s both" }}>
          Badan Koordinasi Kabupaten / Kota
        </p>
        <p className="mb-10 max-w-xl text-base font-light leading-relaxed text-white/60" style={{ animation: "fadeUp 0.9s 0.4s both" }}>
          Ujung tombak ekosistem pengusaha desa JE-P3 di tingkat kabupaten dan kota — menggerakkan potensi lokal, menghubungkan komunitas, dan menjembatani kebijakan nasional ke lapangan.
        </p>
        <p className="mb-10 text-xs font-semibold uppercase tracking-[0.3em] text-white/40" style={{ animation: "fadeUp 0.9s 0.45s both" }}>
          Governance · Delivery · Compliance · Community · Growth
        </p>

        <div className="flex flex-wrap justify-center gap-4" style={{ animation: "fadeUp 0.9s 0.55s both" }}>
          <a href="#struktur" className="rounded-full px-8 py-3.5 text-sm font-bold uppercase tracking-widest transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg,#16a34a,#065f46)", color: "#fff", boxShadow: "0 6px 30px rgba(22,163,74,0.45)" }}>
            Lihat Struktur
          </a>
          <a href="#bidang" className="rounded-full border px-8 py-3.5 text-sm font-bold uppercase tracking-widest transition-all hover:scale-105"
            style={{ borderColor: "rgba(74,222,128,0.4)", color: "#4ade80" }}>
            Bidang &amp; Divisi
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ animation: "float 2.5s ease-in-out infinite" }}>
          <div className="flex h-10 w-6 items-start justify-center rounded-full border p-1.5" style={{ borderColor: "rgba(74,222,128,0.3)" }}>
            <div className="h-2 w-1 rounded-full" style={{ background: "#4ade80", animation: "float 1.5s ease-in-out infinite" }} />
          </div>
          <p className="text-[10px] uppercase tracking-widest text-white/30">Scroll</p>
        </div>
      </section>

      {/* STATS */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <Stat num={514} label="Kabupaten / Kota" delay={0} />
            <Stat num={83763} label="Desa Target" delay={100} />
            <Stat num={195} label="Negara Target" delay={200} />
            <Stat num={100} label="Potensi Member" suffix="K+" delay={300} />
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section className="section" id="tentang">
        <div className="container">
          <div className="grid items-center gap-16 md:grid-cols-2">
            <div style={{ animation: "fadeUp 0.7s both" }}>
              <span className="mb-4 inline-block rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em]"
                style={{ borderColor: "rgba(74,222,128,0.35)", color: "#4ade80", background: "rgba(22,163,74,0.1)" }}>
                Tentang Bakorda
              </span>
              <h2 className="mb-6 text-4xl font-black uppercase leading-tight"
                style={{ fontFamily: "'Cinzel',serif", background: "linear-gradient(135deg,#fff 30%,#4ade80 80%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Koordinasi Daerah Tingkat Kabupaten / Kota
              </h2>
              <p className="mb-6 leading-relaxed text-white/60">
                Bakorda adalah unit koordinasi JE-P3 yang beroperasi di tingkat kabupaten dan kota. Bertanggung jawab atas eksekusi program, pembinaan anggota, serta sinergi dengan pemerintah daerah dan mitra lokal untuk mendorong pertumbuhan ekonomi berbasis komunitas digital.
              </p>
              <div className="space-y-3">
                {[
                  "Eksekusi program ekosistem di wilayah kabupaten / kota",
                  "Koordinasi vertikal: Bakorwil ↔ Bakorda ↔ Bakorancam",
                  "Layanan anggota, verifikasi, dan aktivasi komunitas lokal",
                  "Sinergi pemda, UMKM, BUMDes, dan koperasi setempat",
                  "Implementasi Smart Village & Desa Digital di daerah",
                ].map((t, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "#4ade80", boxShadow: "0 0 8px #4ade80" }} />
                    <p className="text-sm text-white/60">{t}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex justify-center" style={{ animation: "fadeUp 0.7s 0.2s both" }}>
              <div className="absolute rounded-2xl" style={{ width: 280, height: 320, background: "rgba(22,163,74,0.03)", border: "1px solid rgba(74,222,128,0.08)", transform: "rotate(-7deg) translate(-22px,22px)" }} />
              <div className="absolute rounded-2xl" style={{ width: 280, height: 320, background: "rgba(22,163,74,0.05)", border: "1px solid rgba(74,222,128,0.12)", transform: "rotate(4deg) translate(18px,12px)" }} />
              <div className="glass relative flex w-72 flex-col items-center rounded-2xl p-8 text-center"
                style={{ animation: "float 4.5s ease-in-out infinite", boxShadow: "0 20px 70px rgba(0,0,0,0.5), 0 0 40px rgba(22,163,74,0.08)" }}>
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full text-4xl"
                  style={{ background: "linear-gradient(135deg,rgba(22,163,74,0.25),rgba(22,163,74,0.05))", border: "1.5px solid rgba(74,222,128,0.35)", animation: "pulse-green 2.5s ease-in-out infinite" }}>
                  🏛️
                </div>
                <p className="mb-1 text-xl font-black uppercase" style={{ fontFamily: "'Cinzel',serif", color: "#4ade80" }}>BAKORDA</p>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Badan Koordinasi</p>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Kabupaten / Kota</p>
                <div className="my-5 h-px w-full" style={{ background: "linear-gradient(90deg,transparent,#4ade80,transparent)" }} />
                <div className="grid w-full grid-cols-2 gap-3 text-center">
                  {[["514", "Kab/Kota"], ["83.7K", "Desa"]].map(([v, l]) => (
                    <div key={l}>
                      <p className="text-lg font-black" style={{ color: "#4ade80" }}>{v}</p>
                      <p className="text-[10px] text-white/40 uppercase tracking-wider">{l}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-xs text-white/30">JE-P3 Network</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PIMPINAN */}
      <section className="section" id="struktur">
        <div className="container">
          <SectionHeader label="Pimpinan Bakorda" title="Struktur Kepemimpinan" sub="Jabatan telah disiapkan — nama menunggu penetapan resmi" />

          <div className="mx-auto mb-12 max-w-md rounded-2xl p-8 text-center" style={{ animation: "fadeUp 0.7s both", background: "rgba(22,163,74,0.08)", border: "1px solid rgba(74,222,128,0.3)", boxShadow: "0 0 60px rgba(22,163,74,0.08)" }}>
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full text-3xl"
              style={{ background: "rgba(22,163,74,0.2)", border: "2px solid rgba(74,222,128,0.5)", animation: "pulse-green 3s ease-in-out infinite" }}>
              👤
            </div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.3em]" style={{ color: "#4ade80" }}>Ketua Bakorda</p>
            <p className="mb-3 text-xl font-black text-white">— Menunggu Penetapan —</p>
            <p className="text-sm text-white/50">Kepemimpinan tertinggi Bakorda; koordinasi program daerah; representasi kabupaten/kota; pengesahan seluruh kegiatan.</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "⚡", role: "Wakil Ketua", title: "Wakil Ketua Bakorda", desc: "Mendukung ketua; operasional harian; koordinasi lintas seksi; menggantikan ketua saat berhalangan.", delay: 0 },
              { icon: "📋", role: "Sekretaris", title: "Sekretaris Bakorda", desc: "Administrasi, tata kelola, dokumentasi, surat-menyurat, notulensi, dan SOP organisasi daerah.", delay: 80 },
              { icon: "📂", role: "Wakil Sekretaris", title: "Wakil Sekretaris", desc: "Mendukung sekretaris; arsip digital; koordinasi program; laporan kegiatan daerah.", delay: 160 },
              { icon: "💰", role: "Bendahara", title: "Bendahara Bakorda", desc: "Pengelolaan keuangan daerah; treasury; penganggaran; pelaporan; kepatuhan & kontrol internal.", delay: 240 },
              { icon: "🧾", role: "Wakil Bendahara", title: "Wakil Bendahara", desc: "Manajemen kas program; pembiayaan kegiatan; rekonsiliasi; dukungan audit keuangan.", delay: 320 },
              { icon: "📢", role: "Humas & Media", title: "Kepala Humas & Media", desc: "Komunikasi publik; media lokal; kanal digital; narasi & publikasi daerah.", delay: 400 },
            ].map((c) => <Card key={c.role} {...c} />)}
          </div>
        </div>
      </section>

      {/* BIDANG */}
      <section className="section" id="bidang">
        <div className="container">
          <SectionHeader label="Bidang & Divisi" title="Struktur Kerja Daerah" sub="Setiap bidang memiliki program, deliverables, dan KPI terukur" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "🌾", role: "Bidang I", title: "Ekonomi, Pangan & Logistik", desc: "Penguatan rantai pasok lokal, agribisnis, distribusi produk desa, offtaker, dan akses pasar daerah.", delay: 0 },
              { icon: "💻", role: "Bidang II", title: "Digital & Inovasi Daerah", desc: "Digitalisasi UMKM lokal, onboarding platform JE-P3, pelatihan digital, dan manajemen data daerah.", delay: 80 },
              { icon: "📚", role: "Bidang III", title: "Pendidikan & Pelatihan", desc: "Pelatihan kompetensi, sertifikasi, kaderisasi pengusaha muda, dan pemberdayaan SDM daerah.", delay: 160 },
              { icon: "🤲", role: "Bidang IV", title: "Keanggotaan & Komunitas", desc: "Akuisisi anggota, verifikasi, aktivasi komunitas pengusaha, iuran, dan jaringan alumni daerah.", delay: 240 },
              { icon: "🏗️", role: "Bidang V", title: "Kemitraan & Investasi", desc: "Kolaborasi pemda, BUMN, swasta lokal; akses pembiayaan; fasilitasi perizinan; jaringan investor.", delay: 320 },
              { icon: "⚖️", role: "Bidang VI", title: "Legal, Etik & Kepatuhan", desc: "Tata kelola hukum, kode etik daerah, kepatuhan regulasi, mitigasi risiko, perlindungan anggota.", delay: 400 },
              { icon: "📊", role: "Bidang VII", title: "Riset, Data & Evaluasi", desc: "Riset potensi daerah, monitoring program, evaluasi dampak, pelaporan kinerja berbasis data.", delay: 480 },
              { icon: "🌱", role: "Bidang VIII", title: "ESG, CSR & Keberlanjutan", desc: "Program sosial, lingkungan, keberlanjutan ekonomi lokal, dan pelaporan dampak berbasis ESG.", delay: 560 },
              { icon: "🎯", role: "Bidang IX", title: "Event, Protokol & Media", desc: "Acara daerah, protokol resmi, dokumentasi, kemitraan media lokal, dan konten digital resmi.", delay: 640 },
            ].map((c) => <Card key={c.role} {...c} />)}
          </div>
        </div>
      </section>

      {/* TERITORIAL */}
      <section className="section" id="teritorial">
        <div className="container">
          <SectionHeader label="Hirarki Organisasi" title="Posisi Bakorda dalam Ekosistem JE-P3" sub="Pusat → Wilayah → Kabupaten/Kota → Kecamatan → Desa" />
          <div className="mx-auto max-w-2xl space-y-3">
            {[
              { level: "BKN", name: "Bakornas (Pusat Nasional)", desc: "Kebijakan nasional; standardisasi; pusat data & program JE-P3", color: "#86efac", delay: 0 },
              { level: "BWL", name: "Bakorwil (Provinsi / Regional)", desc: "Koordinasi tingkat provinsi; sinkronisasi program; pembinaan Bakorda", color: "#4ade80", delay: 80 },
              { level: "BKD", name: "BAKORDA (Kabupaten / Kota)", desc: "Eksekusi program daerah; layanan anggota; kolaborasi pemda & mitra lokal", color: "#22c55e", isActive: true, delay: 160 },
              { level: "BCM", name: "Bakorancam (Kecamatan)", desc: "Implementasi komunitas; pendampingan UMKM; integrasi data lapangan", color: "#16a34a", delay: 240 },
              { level: "BDK", name: "Bakordeka (Desa / Kelurahan)", desc: "Unit akar rumput; penguatan produksi; validasi data; aktivasi komunitas", color: "#15803d", delay: 320 },
            ].map((t) => <TierBadge key={t.level} {...t} />)}
          </div>
        </div>
      </section>

      {/* PROGRAM */}
      <section className="section">
        <div className="container">
          <SectionHeader label="Program Unggulan" title="Fokus Kerja Bakorda" sub="Empat pilar utama yang menjadi landasan program daerah JE-P3" />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { num: "01", title: "Desa Digital & Smart Village", desc: "Percepatan transformasi digital desa; digitalisasi UMKM; infrastruktur data komunitas; onboarding platform JE-P3.", tags: ["Digital","Desa","IoT"], delay: 0 },
              { num: "02", title: "Rantai Pasok Lokal ↔ Nasional", desc: "Konsolidasi produk unggulan daerah; kurasi offtaker; standardisasi produk; akses distribusi dan ekspor nasional.", tags: ["Supply Chain","Pangan","Ekspor"], delay: 100 },
              { num: "03", title: "Kaderisasi Pengusaha Daerah", desc: "Pelatihan wirausaha berbasis JE-P3 Academy; mentoring; inkubasi bisnis daerah; koneksi jaringan nasional.", tags: ["Kaderisasi","Wirausaha","SDM"], delay: 200 },
              { num: "04", title: "Diplomasi Ekonomi Daerah", desc: "Kolaborasi pemda; fasilitasi MOU lokal; positioning daerah dalam agenda ekonomi JE-P3 nasional & global.", tags: ["Kemitraan","Pemerintah","Global"], delay: 300 },
            ].map((p) => (
              <div key={p.num} className="group relative overflow-hidden rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1"
                style={{ animationDelay: `${p.delay}ms`, animation: "fadeUp 0.7s both", background: "rgba(22,163,74,0.04)", border: "1px solid rgba(74,222,128,0.12)", backdropFilter: "blur(12px)" }}>
                <div className="absolute right-6 top-5 text-7xl font-black opacity-[0.04]" style={{ fontFamily: "'Cinzel',serif", color: "#4ade80" }}>{p.num}</div>
                <p className="mb-2 text-xs font-bold uppercase tracking-widest" style={{ color: "#4ade80" }}>Program {p.num}</p>
                <h3 className="mb-3 text-xl font-black text-white">{p.title}</h3>
                <p className="mb-5 text-sm leading-relaxed text-white/50">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full px-3 py-1 text-xs font-semibold"
                      style={{ background: "rgba(22,163,74,0.12)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.2)" }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
                  style={{ background: "linear-gradient(90deg,transparent,#4ade80,#16a34a,transparent)" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl px-8 py-16 text-center"
            style={{ background: "linear-gradient(135deg,rgba(22,163,74,0.15) 0%,rgba(6,95,70,0.08) 100%)", border: "1px solid rgba(74,222,128,0.25)", boxShadow: "0 0 80px rgba(22,163,74,0.07)" }}>
            <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-10"
              style={{ background: "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(74,222,128,0.03) 3px,rgba(74,222,128,0.03) 4px)" }} />
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-3xl"
              style={{ background: "rgba(22,163,74,0.18)", border: "1.5px solid rgba(74,222,128,0.4)", animation: "pulse-green 2.5s ease-in-out infinite" }}>
              🚀
            </div>
            <h2 className="mb-4 text-3xl font-black uppercase md:text-4xl"
              style={{ fontFamily: "'Cinzel',serif", background: "linear-gradient(135deg,#fff,#4ade80)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Bergabung dengan Bakorda JE-P3
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-white/60">
              Jadilah bagian dari ekosistem pengusaha desa terbesar Indonesia. Daftarkan kabupaten / kota Anda dan mulai perjalanan menuju kemakmuran digital bersama JE-P3.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#" className="rounded-full px-10 py-4 text-sm font-black uppercase tracking-widest transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg,#16a34a,#065f46)", color: "#fff", boxShadow: "0 6px 30px rgba(22,163,74,0.5)" }}>
                Daftar Sekarang
              </a>
              <a href="#" className="rounded-full border px-10 py-4 text-sm font-bold uppercase tracking-widest transition-all hover:scale-105"
                style={{ borderColor: "rgba(74,222,128,0.4)", color: "#4ade80" }}>
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(74,222,128,0.1)", background: "rgba(5,14,9,0.9)", backdropFilter: "blur(20px)" }}>
        <div className="container px-6 py-12">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full font-black text-sm"
                  style={{ background: "linear-gradient(135deg,#16a34a,#065f46)", fontFamily: "'Cinzel',serif", color: "#fff" }}>JE</div>
                <div>
                  <p className="text-sm font-black uppercase leading-none" style={{ fontFamily: "'Cinzel',serif", color: "#4ade80" }}>JE-P3</p>
                  <p className="text-[10px] text-white/40">Bakorda Kab/Kota</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-white/50">Badan Koordinasi Kabupaten / Kota — Jaringan Ekosistem Pengusaha Persatuan Pembangunan. Desa Digital Go Global.</p>
            </div>
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-widest" style={{ color: "#4ade80" }}>Navigasi</p>
              <div className="space-y-2">
                {["Tentang Bakorda","Struktur Kepemimpinan","Bidang & Divisi","Program Unggulan","Hirarki Organisasi"].map((l) => (
                  <a key={l} href="#" className="block text-sm text-white/50 transition-colors"
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#4ade80")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}>{l}</a>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-widest" style={{ color: "#4ade80" }}>Kontak</p>
              <div className="space-y-2 text-sm text-white/50">
                <p>Jakarta, Indonesia</p>
                <p>info@pppbisnis.com</p>
                <p>+62 812 2234 5856</p>
              </div>
              <div className="mt-6 rounded-xl p-4 text-center text-xs text-white/40"
                style={{ background: "rgba(22,163,74,0.06)", border: "1px dashed rgba(74,222,128,0.15)" }}>
                Bagian dari jaringan{" "}
                <a href="https://www.pppbisnis.com" style={{ color: "#4ade80" }} target="_blank" rel="noreferrer">pppbisnis.com</a>
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs text-white/30"
            style={{ borderColor: "rgba(74,222,128,0.08)" }}>
            <p>© 2026 JE-P3™. Seluruh hak cipta dilindungi.</p>
            <div className="flex gap-6">
              {["Kebijakan Privasi","Syarat & Ketentuan","FAQ"].map((l) => (
                <a key={l} href="#" className="transition-colors hover:text-white/60">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
