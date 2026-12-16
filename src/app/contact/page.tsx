"use client";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <section className="section" style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="rune-line" style={{ marginBottom: 20 }}>
          <span
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: 12,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--violet-mid)",
            }}
          >
            Get in touch
          </span>
        </div>
        <h1 style={{ fontSize: "clamp(30px, 4vw, 40px)", marginBottom: 24 }}>Contact</h1>
        <p style={{ opacity: 0.75, marginBottom: 32 }}>
          Have a question before booking? Reach out directly on WhatsApp.
        </p>
        <a
          href="https://wa.me/917982882591"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-fairy"
          style={{ display: "inline-flex", marginBottom: 40 }}
        >
          Chat on WhatsApp
        </a>

        {/* Business contact details */}
        <div
          className="card-fairy"
          style={{ padding: "24px 28px", textAlign: "left", fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.9 }}
        >
          <p style={{ margin: 0 }}>
            <strong style={{ color: "var(--lavender)" }}>Business:</strong> AstroTarot by Ishita Nag
          </p>
          <p style={{ margin: 0 }}>
            <strong style={{ color: "var(--lavender)" }}>Location:</strong> Gurugram, India
          </p>
          <p style={{ margin: 0 }}>
            <strong style={{ color: "var(--lavender)" }}>Email:</strong>{" "}
            <a href="mailto:healandpeace7@gmail.com" style={{ color: "var(--silver)" }}>
              healandpeace7@gmail.com
            </a>
          </p>
          <p style={{ margin: 0 }}>
            <strong style={{ color: "var(--lavender)" }}>Phone / WhatsApp:</strong>{" "}
            <a href="tel:+917982882591" style={{ color: "var(--silver)" }}>
              +91 79828 82591
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
