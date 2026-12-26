"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo } from "@/lib/data";

const stats = [
  { value: "7+", label: "Years Experience" },
  { value: "15+", label: "Apps Shipped" },
  { value: "80%", label: "Satisfaction Boost" },
  { value: "200K+", label: "Bnbit Downloads" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section" style={{ padding: "7rem 1.5rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "4rem" }}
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
            01 — About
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
            Building software
            <br />
            <span
              style={{
                background:
                  "linear-gradient(135deg, #4f8ef7, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              that makes an impact.
            </span>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gap: "4rem",
            alignItems: "start",
          }}
          className="grid grid-cols-1 md:grid-cols-2"
        >
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              style={{
                fontSize: "1.1rem",
                color: "#9090a8",
                lineHeight: 1.8,
                marginBottom: "1.5rem",
              }}
            >
              I&apos;m a{" "}
              <span style={{ color: "#f0f0f8", fontWeight: 500 }}>
                Senior Mobile Engineer
              </span>{" "}
              with 7+ years of hands-on experience crafting high-quality
              applications for iOS, Android, and cross-platform using Flutter.
            </p>
            <p
              style={{
                fontSize: "1.05rem",
                color: "#9090a8",
                lineHeight: 1.8,
                marginBottom: "1.5rem",
              }}
            >
              Trained by{" "}
              <span style={{ color: "#f0f0f8", fontWeight: 500 }}>
                Flutter & Dart Google Experts
              </span>
              , I specialize in clean architecture, real-time systems, and
              developer experience. I&apos;ve shipped live-streaming platforms,
              a creator app with 200K+ downloads, fintech tools, property marketplaces, and open-source packages
              used by developers worldwide.
            </p>
            <p
              style={{
                fontSize: "1.05rem",
                color: "#9090a8",
                lineHeight: 1.8,
              }}
            >
              Beyond code, I lead teams, mentor engineers, and bridge the gap
              between design and engineering to deliver products that feel
              premium and perform flawlessly.
            </p>

            {/* Languages */}
            <div
              style={{
                marginTop: "2rem",
                display: "flex",
                gap: "0.5rem",
                flexWrap: "wrap",
              }}
            >
              {["🇬🇧 English", "🇪🇹 Amharic"].map((lang) => (
                <span
                  key={lang}
                  style={{
                    padding: "0.3rem 0.8rem",
                    borderRadius: "6px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    color: "#9090a8",
                    fontSize: "0.82rem",
                  }}
                >
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.35 + i * 0.1,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  style={{
                    padding: "1.75rem",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    transition: "all 0.3s ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.background = "rgba(79,142,247,0.06)";
                    el.style.borderColor = "rgba(79,142,247,0.2)";
                    el.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.background = "rgba(255,255,255,0.02)";
                    el.style.borderColor = "rgba(255,255,255,0.06)";
                    el.style.transform = "none";
                  }}
                >
                  <div
                    style={{
                      fontSize: "clamp(2rem, 4vw, 2.8rem)",
                      fontWeight: 800,
                      letterSpacing: "-0.04em",
                      background:
                        "linear-gradient(135deg, #4f8ef7, #8b5cf6)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      lineHeight: 1,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "#5a5a70",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Education card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.75, duration: 0.5, ease: "easeOut" }}
              style={{
                marginTop: "1rem",
                padding: "1.25rem 1.5rem",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "10px",
                  background: "rgba(79,142,247,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.1rem",
                  flexShrink: 0,
                }}
              >
                🎓
              </div>
              <div>
                <div
                  style={{
                    color: "#f0f0f8",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                  }}
                >
                  B.Sc. Software Engineering
                </div>
                <div style={{ color: "#5a5a70", fontSize: "0.78rem" }}>
                  Computer Science &amp; Engineering
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
