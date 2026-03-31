import { personalInfo } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "2rem 1.5rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <p
          style={{
            color: "#5a5a70",
            fontSize: "0.8rem",
            letterSpacing: "0.04em",
          }}
        >
          © {year} {personalInfo.name} · Built with Next.js & Framer Motion
        </p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#5a5a70", fontSize: "0.8rem", textDecoration: "none" }}
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            style={{ color: "#5a5a70", fontSize: "0.8rem", textDecoration: "none" }}
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
