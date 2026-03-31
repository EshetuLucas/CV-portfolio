"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { testimonials } from "@/lib/data";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

const avatarColors = [
  "linear-gradient(135deg, #4f8ef7 0%, #22d3ee 100%)",
  "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
  "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="testimonials"
      className="section"
      style={{ padding: "7rem 1.5rem" }}
    >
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
            Testimonials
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
            What people
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #4f8ef7, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              say about me.
            </span>
          </h2>
        </motion.div>

        {/* Testimonial cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ display: "grid", gap: "1.5rem" }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.15 + i * 0.15,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                padding: "2rem",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                transition: "all 0.3s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = "rgba(79,142,247,0.04)";
                el.style.borderColor = "rgba(79,142,247,0.15)";
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = "rgba(255,255,255,0.02)";
                el.style.borderColor = "rgba(255,255,255,0.06)";
                el.style.transform = "none";
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: avatarColors[i % avatarColors.length],
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "-0.02em",
                  overflow: "hidden",
                  flexShrink: 0,
                  position: "relative",
                }}
              >
                {t.image ? (
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    sizes="80px"
                    style={{
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  getInitials(t.name)
                )}
              </div>

              {/* Name */}
              <h3
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#f0f0f8",
                  margin: "0 0 0.25rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {t.name}
              </h3>

              {/* Role */}
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "#4f8ef7",
                  fontWeight: 500,
                  margin: "0 0 0.15rem",
                }}
              >
                {t.role}
              </p>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "#5a5a70",
                  margin: "0 0 1.25rem",
                }}
              >
                {t.company}
              </p>

              {/* Quote */}
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#9090a8",
                  lineHeight: 1.75,
                  margin: 0,
                  flex: 1,
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
