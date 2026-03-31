"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories, type SkillCategory } from "@/lib/data";

// ─── Single skill pill ────────────────────────────────────────────────────────
function SkillPill({
  skill,
  delay,
  accent,
}: {
  skill: string;
  delay: number;
  accent: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4, ease: "backOut" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "0.4rem 0.85rem",
        borderRadius: "8px",
        border: hovered
          ? "1px solid rgba(79,142,247,0.35)"
          : "1px solid rgba(255,255,255,0.07)",
        background: hovered
          ? "rgba(79,142,247,0.08)"
          : "rgba(255,255,255,0.03)",
        color: hovered ? "#f0f0f8" : "#9090a8",
        fontSize: "0.83rem",
        fontFamily: "var(--font-mono)",
        letterSpacing: "0.02em",
        transition: "all 0.2s ease",
        transform: hovered ? "translateY(-2px)" : "none",
        cursor: "default",
        display: "inline-block",
        whiteSpace: "nowrap",
      }}
    >
      {skill}
    </motion.span>
  );
}

// ─── Category block ───────────────────────────────────────────────────────────
function CategoryBlock({
  category,
  catIndex,
  inView,
}: {
  category: SkillCategory;
  catIndex: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: catIndex * 0.1,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        padding: "1.5rem",
        borderRadius: "14px",
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      {/* Category header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.6rem",
          marginBottom: "1.25rem",
        }}
      >
        <span style={{ fontSize: "1rem" }}>{category.icon}</span>
        <span
          style={{
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "#f0f0f8",
            letterSpacing: "0.02em",
          }}
        >
          {category.label}
        </span>
        {/* Colored underline */}
        <div
          style={{
            flex: 1,
            height: 1,
            background: `linear-gradient(90deg, ${
              category.color.includes("blue")
                ? "rgba(79,142,247,0.4)"
                : category.color.includes("purple")
                ? "rgba(139,92,246,0.4)"
                : category.color.includes("emerald")
                ? "rgba(52,211,153,0.4)"
                : category.color.includes("orange")
                ? "rgba(251,146,60,0.4)"
                : "rgba(79,142,247,0.4)"
            }, transparent)`,
          }}
        />
      </div>

      {/* Skills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {category.skills.map((skill, i) => (
          <SkillPill
            key={skill}
            skill={skill}
            delay={inView ? catIndex * 0.1 + i * 0.04 : 0}
            accent={category.color}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function Skills() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      style={{
        padding: "7rem 1.5rem",
        background: "rgba(255,255,255,0.01)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "3rem" }}
        >
          <p
            style={{
              fontSize: "0.72rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#4f8ef7",
              marginBottom: "0.75rem",
              fontFamily: "var(--font-mono)",
            }}
          >
            Skills
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#f0f0f8",
              margin: 0,
            }}
          >
            Tools of
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #4f8ef7, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              my trade.
            </span>
          </h2>
        </motion.div>

        {/* Skills grid */}
        <div
          ref={gridRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))",
            gap: "1rem",
          }}
        >
          {skillCategories.map((cat, i) => (
            <CategoryBlock
              key={cat.label}
              category={cat}
              catIndex={i}
              inView={gridInView}
            />
          ))}
        </div>

        {/* Languages note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          style={{
            marginTop: "2.5rem",
            padding: "1.25rem 1.5rem",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.05)",
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontSize: "0.78rem",
              color: "#5a5a70",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: "var(--font-mono)",
            }}
          >
            Human languages
          </span>
          {["🇬🇧 English — Bilingual", "🇪🇹 Amharic — Native"].map((lang) => (
            <span
              key={lang}
              style={{
                fontSize: "0.85rem",
                color: "#9090a8",
              }}
            >
              {lang}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
