"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Pages where the sticky CTA should NOT appear
// (user is already on booking flow, checkout, or admin)
const HIDDEN_ON = ["/book", "/cart", "/free-reading", "/shop/order-confirmed"];

export default function MobileBookCTA() {
  const pathname = usePathname();

  // Hide on admin pages, book page, cart, and order confirmation
  if (!pathname) return null;
  if (pathname.startsWith("/admin")) return null;
  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  return (
    <>
      {/* Spacer so page content doesn't hide behind the fixed bar */}
      <div
        className="mobile-cta-spacer"
        style={{ height: 72 }}
        aria-hidden="true"
      />

      {/* Fixed bottom bar — mobile only via CSS class */}
      <div className="mobile-cta-bar">
        <Link href="/book" style={{ flex: 1, textDecoration: "none" }}>
          <button
            className="btn-fairy"
            style={{ width: "100%", fontSize: 13, padding: "14px 20px", letterSpacing: "0.1em" }}
          >
            Book a Reading
          </button>
        </Link>
        <Link href="/free-reading" style={{ textDecoration: "none" }}>
          <button
            className="btn-ghost-fairy"
            style={{ fontSize: 12, padding: "14px 18px", whiteSpace: "nowrap" }}
          >
            Free Reading
          </button>
        </Link>
      </div>
    </>
  );
}