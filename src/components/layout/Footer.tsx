import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 10,
        borderTop: "1px solid rgba(200,168,240,0.15)",
        padding: "48px 44px",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 14,
          letterSpacing: "2px",
          color: "var(--moonwhite)",
          marginBottom: 16,
        }}
      >
        ASTRO TAROT
      </p>

      {/* Social / contact links */}
      <div style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 16, flexWrap: "wrap" }}>
        <a
          href="https://www.instagram.com/astrotarothealer/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--silver)", fontSize: 14, textDecoration: "none" }}
        >
          Instagram
        </a>
        <a
          href="mailto:healandpeace7@gmail.com"
          style={{ color: "var(--silver)", fontSize: 14, textDecoration: "none" }}
        >
          Email
        </a>
      </div>

      {/* Legal links */}
      <div style={{ display: "flex", justifyContent: "center", gap: 20, marginBottom: 20, flexWrap: "wrap" }}>
        <Link
          href="/privacy"
          style={{ color: "var(--silver)", fontSize: 12, textDecoration: "none", opacity: 0.55, fontFamily: "var(--font-ui)", letterSpacing: "0.06em" }}
        >
          Privacy Policy
        </Link>
        <span style={{ color: "var(--silver)", opacity: 0.3, fontSize: 12 }}>·</span>
        <Link
          href="/terms"
          style={{ color: "var(--silver)", fontSize: 12, textDecoration: "none", opacity: 0.55, fontFamily: "var(--font-ui)", letterSpacing: "0.06em" }}
        >
          Terms & Conditions
        </Link>
        <span style={{ color: "var(--silver)", opacity: 0.3, fontSize: 12 }}>·</span>
        <Link
          href="/refund"
          style={{ color: "var(--silver)", fontSize: 12, textDecoration: "none", opacity: 0.55, fontFamily: "var(--font-ui)", letterSpacing: "0.06em" }}
        >
          Refund Policy
        </Link>
        <span style={{ color: "var(--silver)", opacity: 0.3, fontSize: 12 }}>·</span>
        <Link
          href="/shipping"
          style={{ color: "var(--silver)", fontSize: 12, textDecoration: "none", opacity: 0.55, fontFamily: "var(--font-ui)", letterSpacing: "0.06em" }}
        >
          Shipping Policy
        </Link>
      </div>

      <p style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--silver)", opacity: 0.5 }}>
        © {new Date().getFullYear()} AstroTarot. All rights reserved.
      </p>
    </footer>
  );
}