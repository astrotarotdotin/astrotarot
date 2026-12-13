import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy — AstroTarot",
  description: "Shipping and delivery information for physical products ordered from AstroTarot.",
};

export default function Page() {
  return (
    <section className="section" style={{ maxWidth: 760, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div className="rune-line" style={{ marginBottom: 20 }}>
          <span style={{ fontFamily: "var(--font-ui)", fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--violet-mid)" }}>
            Legal
          </span>
        </div>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", marginBottom: 12 }}>Shipping Policy</h1>
        <p style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--silver)", opacity: 0.55 }}>
          Last updated: December 2026
        </p>
      </div>

      <div style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.9, color: "var(--silver)", opacity: 0.85 }}>

        <Section title="What we ship">
          Our shop sells physical products such as crystal bracelets. Readings and workshops are delivered online on WhatsApp Video and need no shipping.
        </Section>

        <Section title="Where we ship">
          We ship across India.
        </Section>

        <Section title="Processing and delivery time">
          <ul>
            <li>Orders are packed and handed to the courier within 2 to 3 business days of payment.</li>
            <li>Delivery usually takes 4 to 8 business days after dispatch, depending on your location.</li>
            <li>These timelines are estimates and are not guaranteed.</li>
          </ul>
        </Section>

        <Section title="Courier and tracking">
          Orders ship through Blue Dart or a comparable courier. Tracking details are shared with you on WhatsApp or email once the order is dispatched.
        </Section>

        <Section title="Shipping charges">
          Any shipping charge is shown at checkout before you pay.
        </Section>

        <Section title="Damaged or wrong items">
          Write to us within 48 hours of delivery with a photo and we will arrange a replacement or refund. See our Cancellation and Refund Policy for returns.
        </Section>

        <Section title="Contact">
          healandpeace7@gmail.com or WhatsApp +91 79828 82591.
        </Section>
      </div>
    </section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--lavender)", marginBottom: 12 }}>
        {title}
      </h2>
      <div style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.9, color: "var(--silver)", opacity: 0.85 }}>
        {children}
      </div>
    </div>
  );
}