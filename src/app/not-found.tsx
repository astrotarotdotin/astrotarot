import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found — AstroTarot",
  description: "The page you are looking for does not exist.",
};

// This is a Server Component — no "use client" needed.
// Next.js renders this automatically for any unmatched route.
export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "80px 24px",
      }}
    >
      {/* Decorative number */}
      <p
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(80px, 15vw, 140px)",
          lineHeight: 1,
          color: "var(--violet-mid)",
          opacity: 0.18,
          marginBottom: 0,
          letterSpacing: "0.04em",
          userSelect: "none",
        }}
      >
        404
      </p>

      <div className="rune-line" style={{ marginBottom: 20, marginTop: -20 }}>
        <span
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: 12,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--violet-mid)",
          }}
        >
          Lost in the stars
        </span>
      </div>

      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(26px, 4vw, 38px)",
          marginBottom: 16,
          color: "var(--lavender)",
        }}
      >
        Page Not Found
      </h1>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontStyle: "italic",
          fontSize: 18,
          color: "var(--silver)",
          opacity: 0.75,
          maxWidth: 420,
          margin: "0 auto 40px",
          lineHeight: 1.8,
        }}
      >
        The cards have led you somewhere that does not exist. Let us guide you back.
      </p>

      <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/">
          <button className="btn-fairy">Back to Home</button>
        </Link>
        <Link href="/book">
          <button className="btn-ghost-fairy">Book a Reading</button>
        </Link>
      </div>
    </section>
  );
}