"use client";
import React, { useEffect, useRef, useState } from "react";

/* ── Data ── */
const PLATFORMS = [
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "mohit_uniyal",
    color: "#f97316",
    dimColor: "#7c3210",
    accentRgb: "249,115,22",
    icon: "LC",
    url: "https://leetcode.com/u/anonymous_code_ole/",
    stats: [
      { label: "Problems Solved", value: 900, suffix: "+" },
      { label: "Contests", value: 30, suffix: "+" },
      { label: "Rating", value: 1700, suffix: "+" },
    ],
    badge: "TOP 5%",
  },
  {
    id: "gfg",
    name: "GeeksForGeeks",
    handle: "mohit_uniyal",
    color: "#22c55e",
    dimColor: "#14532d",
    accentRgb: "34,197,94",
    icon: "GG",
    url: "https://www.geeksforgeeks.org/profile/mohituniyaatya",
    stats: [
      { label: "Problems Solved", value: 400, suffix: "+" },
      { label: "Contests", value: 15, suffix: "+" },
      { label: "Rating", value: 1700, suffix: "+" },
    ],
    badge: "4 STAR",
  },
  {
    id: "cf",
    name: "Codeforces",
    handle: "mohit_uniyal",
    color: "#60a5fa",
    dimColor: "#1e3a5f",
    accentRgb: "96,165,250",
    icon: "CF",
    url: "https://codeforces.com/profile/anayozoro",
    stats: [
      { label: "Problems Solved", value: 100, suffix: "+" },
      { label: "Contests", value: 15, suffix: "+" },
      { label: "Rating", value: 1500, suffix: "+" },
    ],
    badge: "SPECIALIST",
  },
];

/* ── Animated counter ── */
function Counter({ target, suffix, active, delay = 0 }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) { setVal(0); return; }
    let start = null;
    const duration = 1200;
    const t = setTimeout(() => {
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(Math.floor(eased * target));
        if (p < 1) requestAnimationFrame(step);
        else setVal(target);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(t);
  }, [active, target, delay]);
  return <>{val.toLocaleString()}{suffix}</>;
}

/* ── Typewriter ── */
function Typewriter({ text, active, speed = 55 }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    if (!active) { setDisplayed(""); return; }
    let i = 0;
    setDisplayed("");
    const iv = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(iv);
    }, speed);
    return () => clearInterval(iv);
  }, [active, text, speed]);
  return <>{displayed}<span style={{ opacity: displayed.length < text.length ? 1 : 0 }}>_</span></>;
}

/* ── Platform Card ── */
function PlatformCard({ p, index, visible }) {
  const [hovered, setHovered] = useState(false);
  const active = visible;
  const entranceDelay = index * 160;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s ease ${entranceDelay}ms, transform 0.6s ease ${entranceDelay}ms`,
        width: "100%",
      }}
    >
      {/* Outer glow */}
      <div style={{
        position: "absolute", inset: -1,
        borderRadius: 4,
        background: `rgba(${p.accentRgb},${hovered ? 0.18 : 0.04})`,
        transition: "background 0.4s ease",
        pointerEvents: "none",
      }} />

      {/* Card shell */}
      <div style={{
        position: "relative",
        background: "rgba(8,12,20,0.95)",
        border: `1px solid rgba(${p.accentRgb},${hovered ? 0.7 : 0.25})`,
        borderRadius: 4,
        overflow: "hidden",
        transition: "border-color 0.3s ease",
        boxShadow: hovered ? `0 0 40px rgba(${p.accentRgb},0.12), inset 0 0 40px rgba(${p.accentRgb},0.03)` : "none",
      }}>

        {/* Scanline overlay */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10,
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)",
        }} />

        {/* Top bar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "10px 16px",
          borderBottom: `1px solid rgba(${p.accentRgb},0.15)`,
          background: `rgba(${p.accentRgb},0.06)`,
        }}>
          <div style={{ display: "flex", gap: 6 }}>
            {["#ff5f57","#ffbd2e","#28c840"].map((c, i) => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.8 }} />
            ))}
          </div>
          <span style={{ fontSize: 10, color: `rgba(${p.accentRgb},0.6)`, letterSpacing: "0.1em" }}>
            {p.handle}
          </span>
          <span style={{
            fontSize: 9, fontWeight: 700, letterSpacing: "0.12em",
            color: p.color, border: `1px solid rgba(${p.accentRgb},0.4)`,
            padding: "2px 7px", borderRadius: 2,
          }}>
            {p.badge}
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: "24px 20px 20px" }}>

          {/* Icon + name */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 4,
              border: `1px solid rgba(${p.accentRgb},0.4)`,
              background: `rgba(${p.accentRgb},0.08)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 15, fontWeight: 800, color: p.color,
              letterSpacing: "0.05em",
              boxShadow: `inset 0 0 16px rgba(${p.accentRgb},0.1)`,
            }}>
              {p.icon}
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", letterSpacing: "0.02em" }}>
                {p.name}
              </div>
              <div style={{ fontSize: 11, color: `rgba(${p.accentRgb},0.6)`, marginTop: 2 }}>
                <Typewriter text={`> status: active`} active={active} speed={50} />
              </div>
            </div>
          </div>

          {/* Stats rows */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {p.stats.map((s, i) => (
              <div key={s.label}>
                {/* Label line */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 5 }}>
                  <span style={{ fontSize: 10, color: "#64748b", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    {s.label}
                  </span>
                  <span style={{ fontSize: 20, fontWeight: 800, color: p.color, lineHeight: 1 }}>
                    <Counter target={s.value} suffix={s.suffix} active={active} delay={i * 200 + 400} />
                  </span>
                </div>
                {/* Mini progress bar */}
                <div style={{ height: 2, background: "rgba(255,255,255,0.05)", borderRadius: 1, overflow: "hidden" }}>
                  <div style={{
                    height: "100%",
                    width: active ? `${Math.min((s.value / (i === 2 ? 2000 : i === 0 ? 1000 : 40)) * 100, 100)}%` : "0%",
                    background: `linear-gradient(90deg, rgba(${p.accentRgb},0.8), rgba(${p.accentRgb},0.3))`,
                    transition: `width 1.4s cubic-bezier(0.4,0,0.2,1) ${i * 200 + 500}ms`,
                    borderRadius: 1,
                  }} />
                </div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: `rgba(${p.accentRgb},0.12)`, margin: "20px 0" }} />

          {/* View Profile button */}
          <a
            href={p.url}
            style={{
              display: "block", textAlign: "center",
              padding: "10px 0",
              border: `1px solid rgba(${p.accentRgb},${hovered ? 0.7 : 0.3})`,
              borderRadius: 3,
              color: p.color,
              fontSize: 12, fontWeight: 700, letterSpacing: "0.14em",
              textTransform: "uppercase",
              textDecoration: "none",
              background: hovered ? `rgba(${p.accentRgb},0.1)` : "transparent",
              transition: "all 0.25s ease",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <span style={{ position: "relative", zIndex: 1 }}>
              {`> open_profile()`}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ── Main section ── */
const CodingStats = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="coding-stats"
      ref={ref}
      style={{
        position: "relative",
        padding: "80px 24px",
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      }}
    >
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: `
          linear-gradient(rgba(96,165,250,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(96,165,250,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }} />

      {/* Glow blobs */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "10%", left: "5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", top: "20%", right: "5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(96,165,250,0.07) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "40%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)" }} />
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto" }}>

        {/* Heading */}
        <div style={{
          marginBottom: 52, textAlign: "center",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-16px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}>
          {/* Terminal prompt */}
          

          <h2 style={{ fontSize: "clamp(26px,5vw,50px)", fontWeight: 800, color: "#f1f5f9", margin: 0, letterSpacing: "-0.01em" }}>
           
            <span style={{
              background: "linear-gradient(90deg,#f97316,#facc15,#22c55e)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Coding Stats
            </span>
          </h2>

          <div style={{ marginTop: 10, fontSize: 20, color: "#C8DAF4", letterSpacing: "0.06em" }}>
            <span style={{ color: "#22c55e" }}>✓</span> 3 platforms &nbsp;·&nbsp;
            <span style={{ color: "#f97316" }}>✓</span> 1400+ problems &nbsp;·&nbsp;
            <span style={{ color: "#60a5fa" }}>✓</span> 60+ contests
          </div>
        </div>

        {/* Cards */}
        <div style={{
          size : "100%", borderRadius: 6, padding: 20,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 30,
          alignItems: "flex-start",
        }}>
          {PLATFORMS.map((p, i) => (
            <PlatformCard key={p.id} p={p} index={i} visible={visible} />
          ))}
        </div>

        {/* Footer line */}
        <div style={{
          marginTop: 40, textAlign: "center",
          fontSize: 11, color: "#1e293b", letterSpacing: "0.1em",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease 0.8s",
        }}>
          {`{ "status": "still grinding" }`}
        </div>
      </div>
    </section>
  );
};

export default CodingStats;