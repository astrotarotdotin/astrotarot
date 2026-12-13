import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy — AstroTarot",
  description: "Cancellation, rescheduling and refund policy for readings, workshops and shop orders at AstroTarot.",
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
        <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", marginBottom: 12 }}>Cancellation & Refund Policy</h1>
        <p style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--silver)", opacity: 0.55 }}>
          Last updated: December 2026
        </p>
      </div>

      <div style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.9, color: "var(--silver)", opacity: 0.85 }}>

        <Section title="Readings (Quick Clarity and Detailed Reading)">
          <ul>
            <li>Cancel more than 24 hours before the session: full refund.</li>
            <li>Cancel within 24 hours of the session: no refund.</li>
            <li>One free reschedule is allowed up to 12 hours before the session.</li>
            <li>If you are more than 15 minutes late without notice, the session may be forfeited without refund.</li>
            <li>If we need to cancel, you will be offered a full refund or a free reschedule.</li>
          </ul>
        </Section>

        <Section title="Emergency Reading">
          Because it is a same-day service, Emergency Reading bookings are non-refundable once confirmed.
        </Section>

        <Section title="Workshops">
          <ul>
            <li>Cancel more than 48 hours before the workshop start date: full refund.</li>
            <li>Cancel within 48 hours: no refund, but you may move your enrolment to the next batch, subject to availability.</li>
          </ul>
        </Section>

        <Section title="Shop orders">
          Returns are accepted within 7 days of delivery for unused, undamaged items in original packaging. Contact us to start a return. If an item arrives damaged, write to us within 48 hours of delivery with a photo.
        </Section>

        <Section title="How refunds are paid">
          Approved refunds go back to the original payment method through Razorpay within 5 to 7 business days.
        </Section>

        <Section title="How to request a refund">
          Email healandpeace7@gmail.com or message us on WhatsApp at +91 79828 82591 with your booking or order reference.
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