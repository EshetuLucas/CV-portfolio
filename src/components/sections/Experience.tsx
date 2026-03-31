"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { experiences, type Experience } from "@/lib/data";

// ─── Timeline entry card ──────────────────────────────────────────────────────
function ExperienceCard({
  exp,
  index,
  isActive,
  onClick,
}: {
  exp: Experience;
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        delay: index * 0.1,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ position: "relative", paddingLeft: "2.5rem" }}
    >
      {/* Timeline dot */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "1.75rem",
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: isActive
            ? "linear-gradient(135deg, #4f8ef7, #8b5cf6)"
            : exp.current
            ? "#22d3ee"
            : "rgba(255,255,255,0.15)",
          boxShadow: exp.current
            ? "0 0 12px rgba(34,211,238,0.6)"
            : isActive
            ? "0 0 12px rgba(79,142,247,0.5)"
            : "none",
          transition: "all 0.3s ease",
          zIndex: 2,
        }}
      />

      {/* Card */}
      <div
        onClick={onClick}
        style={{
          padding: "1.5rem",
          borderRadius: "12px",
          border: isActive
            ? "1px solid rgba(79,142,247,0.3)"
            : "1px solid rgba(255,255,255,0.05)",
          background: isActive
            ? "rgba(79,142,247,0.05)"
            : "rgba(255,255,255,0.02)",
          cursor: "pointer",
          transition: "all 0.3s ease",
          marginBottom: "0.75rem",
        }}
        onMouseEnter={(e) => {
          if (!isActive) {
            (e.currentTarget as HTMLDivElement).style.borderColor =
              "rgba(255,255,255,0.1)";
            (e.currentTarget as HTMLDivElement).style.background =
              "rgba(255,255,255,0.03)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isActive) {
            (e.currentTarget as HTMLDivElement).style.borderColor =
              "rgba(255,255,255,0.05)";
            (e.currentTarget as HTMLDivElement).style.background =
              "rgba(255,255,255,0.02)";
          }
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginBottom: "0.5rem",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                marginBottom: "0.25rem",
              }}
            >
              <span
                style={{
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "#f0f0f8",
                  letterSpacing: "-0.01em",
                }}
              >
                {exp.company}
              </span>
              {exp.current && (
                <span
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    padding: "2px 8px",
                    borderRadius: "4px",
                    background: "rgba(34,211,238,0.12)",
                    color: "#22d3ee",
                    border: "1px solid rgba(34,211,238,0.25)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Current
                </span>
              )}
            </div>
            <div style={{ color: "#9090a8", fontSize: "0.875rem" }}>
              {exp.role}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: "0.78rem",
                color: "#5a5a70",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.02em",
              }}
            >
              {exp.periodShort}
            </div>
            <div style={{ fontSize: "0.72rem", color: "#5a5a70" }}>
              {exp.location}
            </div>
          </div>
        </div>

        {/* Short description always visible */}
        <p
          style={{
            fontSize: "0.85rem",
            color: "#9090a8",
            lineHeight: 1.6,
            margin: "0.5rem 0 0.75rem",
          }}
        >
          {exp.description}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {exp.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>

        {/* Expanded highlights */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              style={{ overflow: "hidden" }}
            >
              <ul
                style={{
                  marginTop: "1rem",
                  padding: 0,
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.4rem",
                  borderTop: "1px solid rgba(255,255,255,0.05)",
                  paddingTop: "1rem",
                }}
              >
                {exp.highlights.map((hl, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      gap: "0.75rem",
                      fontSize: "0.84rem",
                      color: "#9090a8",
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: "#4f8ef7", flexShrink: 0, marginTop: 2 }}>
                      ›
                    </span>
                    {hl}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function ExperienceSection() {
  const [activeId, setActiveId] = useState<number | null>(1); // Default: first open
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      style={{
        padding: "7rem 1.5rem",
        background: "rgba(255,255,255,0.01)",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "3.5rem" }}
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
            02 — Experience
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
            Where I&apos;ve
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #4f8ef7, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              made an impact.
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div
          style={{
            position: "relative",
          }}
        >
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "5px",
              top: "1.75rem",
              bottom: "2rem",
              width: 1,
              background:
                "linear-gradient(to bottom, #4f8ef7, #8b5cf6, rgba(255,255,255,0.05))",
            }}
          />

          {experiences.map((exp, i) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              index={i}
              isActive={activeId === exp.id}
              onClick={() =>
                setActiveId(activeId === exp.id ? null : exp.id)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
