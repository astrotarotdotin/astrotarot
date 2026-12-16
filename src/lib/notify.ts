// Email alerts to the practitioner when a booking, order or workshop
// enrolment is paid. Replaces the WhatsApp alert (no paid BSP needed).
//
// Setup (once, in Vercel → Settings → Environment Variables):
//   ALERT_EMAIL_USER          the Gmail address that sends the alert
//   ALERT_EMAIL_APP_PASSWORD  a Gmail "App Password" (NOT the normal password)
//   ALERT_EMAIL_TO            where alerts go (healandpeace7@gmail.com)
//
// This function never throws. If the email fails, the booking is still saved
// and the failure is only written to the server log.

import nodemailer from "nodemailer";

type Line = [label: string, value: string | number | null | undefined];

function formatIST(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  return d.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }) + " IST";
}

async function sendAlert(subject: string, lines: Line[]): Promise<void> {
  const user = process.env.ALERT_EMAIL_USER;
  const pass = process.env.ALERT_EMAIL_APP_PASSWORD;
  const to = process.env.ALERT_EMAIL_TO || user;

  if (!user || !pass || !to) {
    console.warn("[notify] Email alert skipped: ALERT_EMAIL_* env vars are not set.");
    return;
  }

  const text = lines
    .filter(([, v]) => v !== null && v !== undefined && String(v).trim() !== "")
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 8000,
    });
    await transporter.sendMail({
      from: `AstroTarot Alerts <${user}>`,
      to,
      subject,
      text: `${text}\n\nOpen the admin dashboard to manage this: https://astrotarot.in/admin`,
    });
  } catch (err) {
    console.error("[notify] Email alert failed:", err);
  }
}

export async function notifyBooking(b: {
  name: string; phone: string; email?: string | null;
  pkg: string; slotStart: string; amount?: number; coupon?: string | null;
}) {
  await sendAlert(`New booking: ${b.name}`, [
    ["Client", b.name],
    ["Phone", b.phone],
    ["Email", b.email],
    ["Package", b.pkg.replace(/_/g, " ")],
    ["Session time", formatIST(b.slotStart)],
    ["Amount paid", b.amount !== undefined ? `Rs ${b.amount}` : ""],
    ["Coupon", b.coupon],
  ]);
}

export async function notifyOrder(o: {
  name: string; phone: string; email?: string | null;
  address: unknown; items: unknown; total: number;
}) {
  const items = Array.isArray(o.items)
    ? o.items.map((i: { name?: string; qty?: number }) => `${i.name ?? "Item"} x ${i.qty ?? 1}`).join(", ")
    : "";
  const address =
    typeof o.address === "string"
      ? o.address
      : o.address && typeof o.address === "object"
        ? Object.values(o.address as Record<string, unknown>).filter(Boolean).join(", ")
        : "";
  await sendAlert(`New shop order: ${o.name}`, [
    ["Customer", o.name],
    ["Phone", o.phone],
    ["Email", o.email],
    ["Items", items],
    ["Total paid", `Rs ${o.total}`],
    ["Ship to", address],
  ]);
}

export async function notifyWorkshop(w: {
  name: string; phone: string; email?: string | null; batchDate: string; amount: number;
}) {
  await sendAlert(`New workshop enrolment: ${w.name}`, [
    ["Name", w.name],
    ["Phone", w.phone],
    ["Email", w.email],
    ["Batch starts", w.batchDate],
    ["Amount paid", `Rs ${w.amount}`],
  ]);
}
