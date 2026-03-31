"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo } from "@/lib/data";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const links = [
    {
      label: "LinkedIn",
      value: "eshetu-lukas-83a677192",
      href: personalInfo.linkedin,
      icon: "↗",
    },
    {
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: "→",
    },
  ];

  return (
    <section
      id="contact"
      style={{ padding: "7rem 1.5rem 5rem" }}
    >
      <div
        ref={ref}
        style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}
      >
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            fontSize: "0.72rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#4f8ef7",
            marginBottom: "1.5rem",
            fontFamily: "var(--font-mono)",
          }}
        >
          Contact
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            marginBottom: "1.5rem",
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(135deg, #f0f0f8 0%, #9090a8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Let&apos;s build
            <br />
          </span>
          <span
            style={{
              background:
                "linear-gradient(135deg, #4f8ef7, #8b5cf6, #22d3ee)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            something great.
          </span>
        </motion.h2>

        {/* Sub text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            fontSize: "1.05rem",
            color: "#9090a8",
            lineHeight: 1.7,
            marginBottom: "3rem",
            maxWidth: "500px",
            margin: "0 auto 3rem",
          }}
        >
          I&apos;m open to senior mobile engineering roles, technical
          leadership positions, and interesting freelance projects. Remote
          preferred.
        </motion.p>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{ marginBottom: "2rem" }}
        >
          <a
            href={`mailto:${personalInfo.email}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0.9rem 2.25rem",
              borderRadius: "10px",
              background:
                "linear-gradient(135deg, #4f8ef7 0%, #8b5cf6 100%)",
              color: "#fff",
              fontWeight: 700,
              fontSize: "1rem",
              textDecoration: "none",
              letterSpacing: "-0.01em",
              transition: "opacity 0.2s, transform 0.2s",
              boxShadow: "0 0 30px rgba(79,142,247,0.25)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.opacity = "0.88";
              el.style.transform = "translateY(-2px)";
              el.style.boxShadow = "0 0 50px rgba(79,142,247,0.4)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.opacity = "1";
              el.style.transform = "none";
              el.style.boxShadow = "0 0 30px rgba(79,142,247,0.25)";
            }}
          >
            Say hello →
          </a>
        </motion.div>

        {/* Links row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.45, duration: 0.6 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1.5rem",
            flexWrap: "wrap",
          }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                color: "#9090a8",
                fontSize: "0.875rem",
                textDecoration: "none",
                transition: "color 0.2s ease",
                fontFamily: "var(--font-mono)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#f0f0f8";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#9090a8";
              }}
            >
              <span style={{ color: "#4f8ef7", fontSize: "0.7rem" }}>
                {link.icon}
              </span>
              {link.label}
            </a>
          ))}

          {/* Copy email button */}
          <button
            onClick={copyEmail}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              color: copied ? "#22d3ee" : "#9090a8",
              fontSize: "0.875rem",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              fontFamily: "var(--font-mono)",
              transition: "color 0.2s ease",
            }}
          >
            <span
              style={{
                color: copied ? "#22d3ee" : "#4f8ef7",
                fontSize: "0.7rem",
              }}
            >
              {copied ? "✓" : "⎘"}
            </span>
            {copied ? "Copied!" : "Copy email"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
