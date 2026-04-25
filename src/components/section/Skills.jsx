import React, { useState, useRef, useEffect, createRef } from "react";

const CATEGORIES = [
  {
    id: "frontend",
    label: "Frontend",
    color: "#60a5fa",
    glow: "rgba(96,165,250,0.35)",
    border: "#3b82f6",
    skills: [
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "HTML5",             level: 95 },
      { name: "CSS3",              level: 90 },
      { name: "React.js",          level: 90 },
      { name: "TypeScript",        level: 85 },
      { name: "Tailwind CSS",      level: 90 },
      { name: "Next.js",           level: 80 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    color: "#34d399",
    glow: "rgba(52,211,153,0.35)",
    border: "#10b981",
    skills: [
      { name: "Node.js",       level: 85 },
      { name: "Express.js",    level: 80 },
      { name: "JWT Auth",      level: 75 },
      { name: "REST API",      level: 80 },
      { name: "MongoDB",       level: 80 },
      { name: "MongoDB Atlas", level: 75 },
      { name: "MySQL",         level: 70 },
    ],
  },
  {
    id: "programming",
    label: "Programming",
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.35)",
    border: "#d97706",
    skills: [
      { name: "C",      level: 85 },
      { name: "C++",    level: 85 },
      { name: "Python", level: 80 },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    color: "#f472b6",
    glow: "rgba(244,114,182,0.35)",
    border: "#ec4899",
    skills: [
      { name: "Git",             level: 90 },
      { name: "GitHub",          level: 90 },
      { name: "VS Code",         level: 95 },
      { name: "Postman",         level: 85 },
      { name: "Chrome DevTools", level: 80 },
    ],
  },
];

function levelLabel(n) {
  if (n >= 90) return "Expert";
  if (n >= 80) return "Advanced";
  if (n >= 70) return "Proficient";
  return "Familiar";
}

function SkillPill({ name, level, color, border, glow, visible, delay }) {
  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(12px) scale(0.92)",
        transition: `opacity 0.4s ease ${delay}ms, transform 0.4s ease ${delay}ms`,
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${border}55`,
        borderRadius: "12px",
        padding: "10px 14px",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 0 14px ${glow}`;
        e.currentTarget.style.borderColor = border;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = `${border}55`;
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: `${level}%`,
          background: `linear-gradient(90deg, ${color}18, ${color}08)`,
          borderRadius: "inherit",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: "#e2e8f0", letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
          {name}
        </span>
        <span style={{ fontSize: 11, color, fontWeight: 600, flexShrink: 0 }}>
          {level}%
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ position: "relative", marginTop: 6, height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 4, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: visible ? `${level}%` : "0%",
            background: `linear-gradient(90deg, ${color}, ${color}99)`,
            borderRadius: 4,
            transition: `width 0.9s cubic-bezier(0.4,0,0.2,1) ${delay + 150}ms`,
          }}
        />
      </div>

      {/* Level label */}
      <div style={{ position: "relative", marginTop: 4 }}>
        <span style={{ fontSize: 10, color: "#94a3b8", letterSpacing: "0.04em", textTransform: "uppercase" }}>
          {levelLabel(level)}
        </span>
      </div>
    </div>
  );
}

function TreeConnectors({ containerRef, rootRef, catRefs, colors }) {
  const [lines, setLines] = useState([]);
  const [size, setSize]   = useState({ w: 0, h: 0 });

  const recalc = () => {
    if (!containerRef.current || !rootRef.current) return;
    const cRect = containerRef.current.getBoundingClientRect();
    const rRect = rootRef.current.getBoundingClientRect();

    const newLines = catRefs
      .map((ref, i) => {
        if (!ref.current) return null;
        const bRect = ref.current.getBoundingClientRect();
        return {
          x1: rRect.left + rRect.width  / 2 - cRect.left,
          y1: rRect.bottom - cRect.top,
          x2: bRect.left + bRect.width  / 2 - cRect.left,
          y2: bRect.top  - cRect.top,
          color: colors[i],
        };
      })
      .filter(Boolean);

    setLines(newLines);
    setSize({ w: cRect.width, h: cRect.height });
  };

  useEffect(() => {
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, []);

  /* Brief polling to catch layout-settle after first render */
  useEffect(() => {
    const interval = setInterval(recalc, 80);
    const timeout  = setTimeout(() => clearInterval(interval), 1400);
    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, []);

  if (!size.w) return null;

  return (
    <svg
      style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" }}
      width={size.w}
      height={size.h}
    >
      {lines.map((l, i) => {
        const midY = (l.y1 + l.y2) / 2;
        return (
          <path
            key={i}
            d={`M${l.x1},${l.y1} C${l.x1},${midY} ${l.x2},${midY} ${l.x2},${l.y2}`}
            fill="none"
            stroke={l.color}
            strokeWidth={1.5}
            strokeOpacity={0.5}
            strokeDasharray="5 4"
          />
        );
      })}
    </svg>
  );
}

const Skills = () => {
  const [openCats, setOpenCats]         = useState(new Set(["frontend"]));
  const [sectionVisible, setSectionVisible] = useState(false);

  const containerRef = useRef(null);
  const rootRef      = useRef(null);

  /* One ref per category button — stable across renders */
  const catRefs = useRef(CATEGORIES.map(() => createRef()));

  /* Entrance animation via IntersectionObserver */
  useEffect(() => {
    const el  = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSectionVisible(true); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const toggle = (id) => {
    setOpenCats((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const allOpen   = CATEGORIES.every((c) => openCats.has(c.id));
  const toggleAll = () =>
    setOpenCats(allOpen ? new Set() : new Set(CATEGORIES.map((c) => c.id)));

  return (
    <section
      id="skills"
      style={{ position: "relative", padding: "80px 20px", minHeight: "100vh", overflow: "hidden" }}
    >
      {/* ── Background blobs ── */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
        <div
          className="animate-blob"
          style={{ position: "absolute", top: 80, left: 40, width: 300, height: 300, background: "#3b82f6", borderRadius: "50%", mixBlendMode: "multiply", filter: "blur(80px)", opacity: 0.12 }}
        />
        <div
          className="animate-blob animation-delay-2000"
          style={{ position: "absolute", top: 160, right: 40, width: 300, height: 300, background: "#8b5cf6", borderRadius: "50%", mixBlendMode: "multiply", filter: "blur(80px)", opacity: 0.12 }}
        />
        <div
          className="animate-blob animation-delay-4000"
          style={{ position: "absolute", bottom: 80, left: "35%", width: 300, height: 300, background: "#ec4899", borderRadius: "50%", mixBlendMode: "multiply", filter: "blur(80px)", opacity: 0.12 }}
        />
      </div>

      {/* ── Main container ── */}
      <div ref={containerRef} style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto" }}>

        {/* Heading */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 48,
            opacity: sectionVisible ? 1 : 0,
            transform: sectionVisible ? "translateY(0)" : "translateY(-20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          
          
        </div>

        {/* ── Tree root + branches ── */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>

          {/* Root node */}
          <div
            ref={rootRef}
            style={{
              background: "linear-gradient(135deg,rgba(167,139,250,0.2),rgba(96,165,250,0.1))",
              border: "1.5px solid rgba(167,139,250,0.7)",
              borderRadius: 20,
              padding: "14px 36px",
              color: "#c4b5fd",
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              boxShadow: "0 0 28px rgba(139,92,246,0.3)",
              opacity: sectionVisible ? 1 : 0,
              transform: sectionVisible ? "scale(1)" : "scale(0.85)",
              transition: "opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s",
              position: "relative",
              zIndex: 2,
            }}
          >
            ⬡ Skills
          </div>

          {/* Expand / Collapse all */}
          <button
            onClick={toggleAll}
            style={{
              marginTop: 14,
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 8,
              color: "#94a3b8",
              fontSize: 12,
              padding: "5px 14px",
              cursor: "pointer",
              letterSpacing: "0.04em",
              opacity: sectionVisible ? 1 : 0,
              transition: "opacity 0.5s ease 0.3s, color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#e2e8f0";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#94a3b8";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
            }}
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </button>

          {/* Tree body */}
          <div style={{ position: "relative", width: "100%", marginTop: 8 }}>

            {/* Bezier connector lines */}
            <TreeConnectors
              containerRef={containerRef}
              rootRef={rootRef}
              catRefs={catRefs.current}
              colors={CATEGORIES.map((c) => c.color)}
            />

            {/* Category columns */}
            <div
              style={{
                display: "flex",
                gap: "clamp(8px,2vw,20px)",
                alignItems: "flex-start",
                justifyContent: "center",
              }}
            >
              {CATEGORIES.map((cat, idx) => {
                const isOpen = openCats.has(cat.id);
                return (
                  <div
                    key={cat.id}
                    style={{
                      flex: "1 1 0",
                      minWidth: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      opacity: sectionVisible ? 1 : 0,
                      transform: sectionVisible ? "translateY(0)" : "translateY(20px)",
                      transition: `opacity 0.5s ease ${100 + idx * 80}ms, transform 0.5s ease ${100 + idx * 80}ms`,
                    }}
                  >
                    {/* Spacer for SVG lines */}
                    <div style={{ height: 56 }} />

                    {/* Category button */}
                    <button
                      ref={catRefs.current[idx]}
                      onClick={() => toggle(cat.id)}
                      style={{
                        width: "100%",
                        background: isOpen
                          ? `linear-gradient(135deg,${cat.color}28,${cat.color}10)`
                          : "rgba(255,255,255,0.04)",
                        border: `1.5px solid ${isOpen ? cat.color : cat.color + "55"}`,
                        borderRadius: 14,
                        padding: "10px 10px",
                        cursor: "pointer",
                        color: isOpen ? cat.color : "#cbd5e1",
                        fontWeight: 700,
                        fontSize: "clamp(10px,1.4vw,13px)",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        whiteSpace: "nowrap",
                        boxShadow: isOpen ? `0 0 18px ${cat.glow}` : "none",
                        transition: "all 0.25s ease",
                      }}
                      onMouseEnter={(e) => {
                        if (!isOpen) {
                          e.currentTarget.style.borderColor = cat.color;
                          e.currentTarget.style.color = cat.color;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isOpen) {
                          e.currentTarget.style.borderColor = cat.color + "55";
                          e.currentTarget.style.color = "#cbd5e1";
                        }
                      }}
                    >
                      <span style={{ marginRight: 5, fontSize: 10 }}>{isOpen ? "▾" : "▸"}</span>
                      {cat.label}
                    </button>

                    {/* Vertical stub below button */}
                    <div
                      style={{
                        width: 1,
                        height: isOpen ? 20 : 0,
                        background: `${cat.color}70`,
                        transition: "height 0.3s ease",
                      }}
                    />

                    {/* Skill pills */}
                    <div
                      style={{
                        width: "100%",
                        maxHeight: isOpen ? 800 : 0,
                        overflow: "hidden",
                        transition: "max-height 0.5s cubic-bezier(0.4,0,0.2,1)",
                      }}
                    >
                      <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "0 2px 8px" }}>
                        {cat.skills.map((skill, i) => (
                          <SkillPill
                            key={skill.name}
                            name={skill.name}
                            level={skill.level}
                            color={cat.color}
                            border={cat.border}
                            glow={cat.glow}
                            visible={isOpen}
                            delay={i * 55}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;