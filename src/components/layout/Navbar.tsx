"use client";

/**
 * Navbar — sticky, blurred navigation bar.
 * Fades in from top, shows scroll progress line at bottom.
 * Collapses to hamburger on mobile.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { personalInfo } from "@/lib/data";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const scrollProgress = useScrollProgress();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
        }}
      >
        {/* Scroll progress line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            height: 1,
            width: `${scrollProgress * 100}%`,
            background:
              "linear-gradient(90deg, #4f8ef7, #8b5cf6)",
            transition: "width 0.1s linear",
            zIndex: 101,
          }}
        />

        <div
          style={{
            background: scrolled
              ? "rgba(5, 5, 8, 0.85)"
              : "transparent",
            backdropFilter: scrolled ? "blur(20px)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
            borderBottom: scrolled
              ? "1px solid rgba(255,255,255,0.05)"
              : "none",
            transition: "background 0.3s ease, border-color 0.3s ease",
            padding: "0 1.5rem",
          }}
        >
          <nav
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              height: "64px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Logo */}
            <a
              href="#"
              style={{
                fontWeight: 700,
                fontSize: "1.1rem",
                letterSpacing: "-0.02em",
                textDecoration: "none",
                background: "linear-gradient(135deg, #4f8ef7, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {personalInfo.initials}
            </a>

            {/* Desktop nav */}
            <ul
              style={{
                display: "flex",
                gap: "2rem",
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
              className="hidden md:flex"
            >
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      color: "#9090a8",
                      textDecoration: "none",
                      fontSize: "0.875rem",
                      letterSpacing: "0.01em",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLAnchorElement).style.color = "#f0f0f8";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLAnchorElement).style.color = "#9090a8";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA button */}
            <a
              href={`mailto:${personalInfo.email}`}
              className="hidden md:block"
              style={{
                padding: "0.4rem 1rem",
                borderRadius: "6px",
                border: "1px solid rgba(79,142,247,0.4)",
                color: "#4f8ef7",
                fontSize: "0.8rem",
                textDecoration: "none",
                fontWeight: 500,
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(79,142,247,0.1)";
                el.style.borderColor = "rgba(79,142,247,0.7)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "transparent";
                el.style.borderColor = "rgba(79,142,247,0.4)";
              }}
            >
              Hire me
            </a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: "22px",
                    height: "1.5px",
                    background: "#9090a8",
                    transition: "all 0.3s ease",
                    transform:
                      menuOpen
                        ? i === 0
                          ? "rotate(45deg) translateY(9px)"
                          : i === 2
                          ? "rotate(-45deg) translateY(-9px)"
                          : "scaleX(0)"
                        : "none",
                  }}
                />
              ))}
            </button>
          </nav>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{
                background: "rgba(5,5,8,0.97)",
                backdropFilter: "blur(20px)",
                overflow: "hidden",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <ul
                style={{
                  listStyle: "none",
                  padding: "1rem 1.5rem 1.5rem",
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        color: "#9090a8",
                        textDecoration: "none",
                        fontSize: "1rem",
                        display: "block",
                        padding: "0.5rem 0",
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
