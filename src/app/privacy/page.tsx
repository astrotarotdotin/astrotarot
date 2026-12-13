import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — AstroTarot",
  description: "How AstroTarot collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <section className="section" style={{ maxWidth: 760, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div className="rune-line" style={{ marginBottom: 20 }}>
          <span style={{ fontFamily: "var(--font-ui)", fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--violet-mid)" }}>
            Legal
          </span>
        </div>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", marginBottom: 12 }}>Privacy Policy</h1>
        <p style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--silver)", opacity: 0.55 }}>
          Last updated: August 2026
        </p>
      </div>

      <div style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.9, color: "var(--silver)", opacity: 0.85 }}>

        <Section title="1. Who we are">
          AstroTarot is operated by Ishita Nag, a tarot reader and spiritual wellness practitioner based in India. This website is accessible at astrotarot.in. For any privacy-related queries, contact us at healandpeace7@gmail.com.
        </Section>

        <Section title="2. What information we collect">
          When you book a session, enrol in a workshop, or place a shop order, we collect:
          <ul>
            <li>Your name, WhatsApp number, and email address</li>
            <li>Shipping address (for shop orders only)</li>
            <li>Payment information — processed securely by Razorpay. We do not store card numbers or CVV on our servers.</li>
          </ul>
          When you use the Free Tarot Reading, we store an anonymised hash of your IP address and a browser cookie to enforce the two-reads-per-user limit. No personally identifiable information is stored for this feature.
        </Section>

        <Section title="3. How we use your information">
          <ul>
            <li>To process your booking or order and confirm payment</li>
            <li>To contact you on WhatsApp regarding your session or order status</li>
            <li>To send order dispatch and tracking updates</li>
            <li>To respond to your messages sent via our contact page</li>
          </ul>
          We do not use your data for marketing without your explicit consent, and we do not sell your data to any third party.
        </Section>

        <Section title="4. Payment processing">
          All payments on this website are processed by Razorpay (razorpay.com). When you make a payment, your card details are entered directly on Razorpay's secure payment page. AstroTarot receives only a payment confirmation token — never your card number, CVV, or bank details. Razorpay's privacy policy is available at razorpay.com/privacy.
        </Section>

        <Section title="5. Cookies">
          We use one functional cookie: a session identifier to remember that you have used your free tarot readings. This cookie contains no personal information. We do not use advertising cookies or third-party tracking cookies. Our analytics (Vercel Analytics) are cookieless and do not track individuals.
        </Section>

        <Section title="6. Data sharing">
          We share your data only where necessary to deliver our services:
          <ul>
            <li><strong>Razorpay</strong> — to process payments</li>
            <li><strong>Supabase</strong> — our database provider, hosted in India (Mumbai region), where booking and order records are stored securely</li>
            <li><strong>Cloudinary</strong> — for image hosting (product photos, banners)</li>
          </ul>
          We do not share your data with any marketing, advertising, or analytics companies.
        </Section>

        <Section title="7. Data retention">
          Booking and order records are retained for a minimum of 3 years for accounting and legal compliance. You may request deletion of your personal data at any time by emailing healandpeace7@gmail.com, subject to any legal obligations to retain it.
        </Section>

        <Section title="8. Your rights">
          Under Indian data protection law (DPDP Act 2023) and applicable regulations, you have the right to:
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data (subject to legal retention requirements)</li>
            <li>Withdraw consent at any time</li>
          </ul>
          To exercise any of these rights, email us at healandpeace7@gmail.com.
        </Section>

        <Section title="9. Security">
          We use industry-standard security measures including HTTPS encryption, database row-level security, and hashed credentials. However, no internet transmission is 100% secure, and we cannot guarantee absolute security.
        </Section>

        <Section title="10. Changes to this policy">
          We may update this policy from time to time. Material changes will be reflected in the "Last updated" date above. Continued use of this website after changes constitutes acceptance of the updated policy.
        </Section>

        <Section title="11. Contact">
          For any questions about this Privacy Policy, contact Ishita Nag at healandpeace7@gmail.com or via WhatsApp at +91 79828 82591.
        </Section>

      </div>
    </section>
  );
}

// Reusable section block for clean rendering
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