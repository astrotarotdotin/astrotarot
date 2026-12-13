"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileBookCTA from "./MobileBookCTA";

export default function ConditionalChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    // Admin has its own nav in admin/layout.tsx — no public chrome here
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <div className="page-content">{children}</div>
      <Footer />
      {/* Sticky mobile CTA — only visible on small screens, hidden on pages
          where user is already in the booking or checkout flow */}
      <MobileBookCTA />
    </>
  );
}