"use client";

/**
 * Hero section — full-viewport landing with:
 * - Animated name reveal
 * - Interactive 3D particle field background (lazy loaded)
 * - Cursor-reactive gradient glow
 * - Floating tech badge pills
 * - CTA buttons with hover effects
 */

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { personalInfo, topSkills } from "@/lib/data";

// Lazy load Three.js canvas — keeps initial bundle lean
const ParticleField = dynamic(
  () => import("@/components/three/ParticleField"),
  { ssr: false }
);

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 2.4 + delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [0, -8]);
  const phoneScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);

  return (
    <section
      ref={sectionRef}
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "0 1.5rem",
      }}
    >
      {/* Background glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(79,142,247,0.18) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Secondary glow bottom-right */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-10%",
          right: "-5%",
          width: "50vw",
          height: "50vw",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Three.js particles */}
      <div
        aria-hidden
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      >
        <ParticleField />
      </div>

      {/* Content — two-column layout */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          paddingTop: "80px",
          display: "flex",
          alignItems: "center",
          gap: "2rem",
        }}
        className="flex-col md:flex-row"
      >
        {/* Left: text content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Availability badge */}
          <motion.div {...fadeUp(0)} style={{ marginBottom: "2rem" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.35rem 0.9rem",
                borderRadius: "999px",
                background: "rgba(79,142,247,0.1)",
                border: "1px solid rgba(79,142,247,0.25)",
                fontSize: "0.75rem",
                color: "#4f8ef7",
                letterSpacing: "0.06em",
                fontWeight: 500,
                textTransform: "uppercase",
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#22d3ee",
                  boxShadow: "0 0 8px rgba(34,211,238,0.8)",
                  display: "inline-block",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
              {personalInfo.availability}
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            {...fadeUp(0.1)}
            style={{
              fontSize: "clamp(3rem, 8vw, 6.5rem)",
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
              margin: "0 0 0.4rem",
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #f0f0f8 0%, #9090a8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "block",
              }}
            >
              Eshetu
            </span>
            <span
              style={{
                background:
                  "linear-gradient(135deg, #4f8ef7 0%, #8b5cf6 50%, #22d3ee 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "block",
              }}
            >
              Lukas.
            </span>
          </motion.h1>

          {/* Title */}
          <motion.p
            {...fadeUp(0.2)}
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
              color: "#9090a8",
              margin: "1.5rem 0 1rem",
              fontWeight: 400,
              letterSpacing: "-0.01em",
            }}
          >
            <span style={{ color: "#f0f0f8", fontWeight: 600 }}>
              Senior Mobile Engineer
            </span>
            {" — "}
            {personalInfo.subtitle}
          </motion.p>

          {/* Tagline */}
          <motion.p
            {...fadeUp(0.3)}
            style={{
              fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
              color: "#5a5a70",
              maxWidth: "540px",
              lineHeight: 1.7,
              margin: "0 0 2.5rem",
            }}
          >
            {personalInfo.tagline}
            <br />6+ years building apps that ship to millions.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            {...fadeUp(0.4)}
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "3.5rem",
            }}
          >
            <a
              href="#projects"
              style={{
                padding: "0.75rem 1.75rem",
                borderRadius: "8px",
                background:
                  "linear-gradient(135deg, #4f8ef7 0%, #8b5cf6 100%)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.9rem",
                textDecoration: "none",
                letterSpacing: "0.01em",
                transition: "opacity 0.2s ease, transform 0.2s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform =
                  "translateY(-2px)";
                (e.currentTarget as HTMLAnchorElement).style.opacity = "0.9";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "none";
                (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
              }}
            >
              View my work
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              style={{
                padding: "0.75rem 1.75rem",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#f0f0f8",
                fontWeight: 500,
                fontSize: "0.9rem",
                textDecoration: "none",
                letterSpacing: "0.01em",
                transition: "all 0.2s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "rgba(79,142,247,0.4)";
                el.style.color = "#4f8ef7";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "rgba(255,255,255,0.1)";
                el.style.color = "#f0f0f8";
              }}
            >
              Get in touch
            </a>
          </motion.div>

          {/* Tech skill pills */}
          <motion.div {...fadeUp(0.5)}>
            <p
              style={{
                fontSize: "0.7rem",
                color: "#5a5a70",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              Core Stack
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
              }}
            >
              {topSkills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 3.2 + i * 0.06,
                    duration: 0.4,
                    ease: "backOut",
                  }}
                  style={{
                    padding: "0.3rem 0.75rem",
                    borderRadius: "6px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    color: "#9090a8",
                    fontSize: "0.78rem",
                    fontFamily: "var(--font-mono)",
                    cursor: "default",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLSpanElement;
                    el.style.background = "rgba(79,142,247,0.1)";
                    el.style.borderColor = "rgba(79,142,247,0.3)";
                    el.style.color = "#4f8ef7";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLSpanElement;
                    el.style.background = "rgba(255,255,255,0.04)";
                    el.style.borderColor = "rgba(255,255,255,0.07)";
                    el.style.color = "#9090a8";
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: phone mockup with scroll parallax + hover tilt */}
        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.85 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 2.6, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex"
          style={{
            flex: "0 0 auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            perspective: "1000px",
          }}
        >
          <motion.div
            style={{
              position: "relative",
              width: 500,
              height: 620,
              y: phoneY,
              rotate: phoneRotate,
              scale: phoneScale,
            }}
          >
            {/* Soft glow disc behind the portrait */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: "6% 6% 12%",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(79,142,247,0.20) 0%, rgba(139,92,246,0.10) 42%, transparent 72%)",
                filter: "blur(34px)",
                pointerEvents: "none",
              }}
            />
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: "relative", width: "100%", height: "100%" }}
            >
              <Image
                src="/hero-photo-cutout.png"
                alt="Eshetu Lukas — Senior Mobile Engineer"
                fill
                sizes="500px"
                style={{
                  objectFit: "contain",
                  objectPosition: "center bottom",
                  filter: "drop-shadow(0 24px 50px rgba(0,0,0,0.55))",
                }}
                priority
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontSize: "0.65rem",
            color: "#5a5a70",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 1,
            height: 40,
            background:
              "linear-gradient(to bottom, #4f8ef7, transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
