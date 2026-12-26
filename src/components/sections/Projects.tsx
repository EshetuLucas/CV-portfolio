"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { projects, type Project } from "@/lib/data";

// ─── Project card ─────────────────────────────────────────────────────────────
function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const isClickable = Boolean(project.url);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 8,
      ry: (px - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const openProject = () => {
    if (!project.url) return;
    window.open(project.url, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.08,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
      }}
      onClick={isClickable ? openProject : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openProject();
              }
            }
          : undefined
      }
      tabIndex={isClickable ? 0 : -1}
      role={isClickable ? "link" : undefined}
      aria-label={isClickable ? `Open ${project.name}` : undefined}
      style={{
        position: "relative",
        padding: 0,
        borderRadius: "14px",
        overflow: "hidden",
        border: hovered
          ? "1px solid rgba(79,142,247,0.3)"
          : "1px solid rgba(255,255,255,0.06)",
        background: hovered
          ? "rgba(79,142,247,0.04)"
          : "rgba(255,255,255,0.02)",
        transform: hovered
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px) scale(1.015)`
          : "perspective(900px)",
        transition: hovered
          ? "border 0.3s ease, background 0.3s ease, box-shadow 0.3s ease, transform 0.08s linear"
          : "all 0.4s cubic-bezier(0.22,1,0.36,1)",
        willChange: "transform",
        boxShadow: hovered
          ? "0 20px 50px rgba(0,0,0,0.45), 0 8px 40px rgba(79,142,247,0.12), 0 0 0 1px rgba(79,142,247,0.15)"
          : "none",
        cursor: isClickable ? "pointer" : "default",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Shine overlay on hover */}
      {hovered && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "14px",
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.08) 0%, transparent 55%)`,
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      )}

      {/* Project image */}
      {project.image && (
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "1024 / 494",
          }}
        >
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            fill
            sizes="(max-width: 768px) 100vw, 340px"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
      )}

      <div
        style={{
          padding: project.image ? "1.25rem 1.5rem 1.5rem" : "1.75rem",
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
        }}
      >
        {/* Category + featured badge */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <span
            style={{
              fontSize: "0.7rem",
              color: "#5a5a70",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: "var(--font-mono)",
            }}
          >
            {project.category}
          </span>
          {(project.highlight || project.featured) && (
            <span
              style={{
                fontSize: "0.65rem",
                padding: "2px 8px",
                borderRadius: "4px",
                background: project.highlight
                  ? "rgba(34,211,238,0.12)"
                  : "rgba(139,92,246,0.12)",
                color: project.highlight ? "#22d3ee" : "#8b5cf6",
                border: project.highlight
                  ? "1px solid rgba(34,211,238,0.3)"
                  : "1px solid rgba(139,92,246,0.25)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              {project.highlight ?? "Featured"}
            </span>
          )}
        </div>

        {/* Name */}
        <h3
          style={{
            fontSize: "1.05rem",
            fontWeight: 700,
            color: "#f0f0f8",
            letterSpacing: "-0.01em",
            marginBottom: "0.6rem",
          }}
        >
          {project.name}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "0.875rem",
            color: "#9090a8",
            lineHeight: 1.65,
            flexGrow: 1,
            marginBottom: "1rem",
          }}
        >
          {project.description}
        </p>

        {/* Metrics */}
        {project.metrics && (
          <p
            style={{
              fontSize: "0.72rem",
              color: "#5a5a70",
              fontFamily: "var(--font-mono)",
              marginBottom: "1rem",
              letterSpacing: "0.02em",
            }}
          >
            {project.metrics}
          </p>
        )}

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
          {project.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const visible = showAll ? projects : featured;

  return (
    <section id="projects" style={{ padding: "7rem 1.5rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "3rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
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
              Projects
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
              Things I&apos;ve
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #4f8ef7, #8b5cf6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                shipped.
              </span>
            </h2>
          </div>

          <button
            onClick={() => setShowAll(!showAll)}
            style={{
              padding: "0.5rem 1.25rem",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "transparent",
              color: "#9090a8",
              fontSize: "0.85rem",
              cursor: "pointer",
              transition: "all 0.2s ease",
              fontFamily: "var(--font-inter)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(79,142,247,0.4)";
              el.style.color = "#4f8ef7";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(255,255,255,0.1)";
              el.style.color = "#9090a8";
            }}
          >
            {showAll ? "Show less" : `Show all (${projects.length})`}
          </button>
        </motion.div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            gap: "1rem",
          }}
        >
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Other projects count */}
        {!showAll && others.length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              textAlign: "center",
              marginTop: "2rem",
              color: "#5a5a70",
              fontSize: "0.85rem",
            }}
          >
            +{others.length} more projects available
          </motion.p>
        )}
      </div>
    </section>
  );
}
