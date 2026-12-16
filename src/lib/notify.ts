// Emails sent after a successful payment.
//
//  1. An alert to the practitioner (Ishita) for every paid booking, shop
//     order and workshop enrolment.
//  2. A confirmation to the customer, if they gave an email address.
//
// Setup (once, in Vercel: Settings, Environment Variables):
//   ALERT_EMAIL_USER          the Gmail address that sends the emails
//   ALERT_EMAIL_APP_PASSWORD  a Gmail "App Password" (NOT the normal password)
//   ALERT_EMAIL_TO            where Ishita's alerts go (healandpeace7@gmail.com)
//
// Nothing in this file ever throws. If an email cannot be sent, the booking,
// order or enrolment is still saved and the problem is only written to the
// server log.

import nodemailer from "nodemailer";
import { packageLabel, formatSessionTime } from "@/lib/format";

// ---- Business details shown in the customer emails -------------------------
// Keep these the same as the Contact page.
const BUSINESS_NAME = "AstroTarot";
const OWNER_NAME = "Ishita Nag";
const OWNER_FIRST_NAME = "Ishita";
const OWNER_LOCATION = "Gurugram, India";
const CONTACT_EMAIL = "healandpeace7@gmail.com";
const CONTACT_PHONE_DISPLAY = "+91 79828 82591";
const CONTACT_WHATSAPP_URL = "https://wa.me/917982882591";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://astrotarot.in").replace(/\/+$/, "");

// ---- Small helpers ----------------------------------------------------------

type Row = [label: string, value: string | string[] | null | undefined];
type Para = { text: string; link?: { label: string; url: string } };

function esc(v: unknown): string {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isEmail(v: unknown): v is string {
  return typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function firstName(name: string): string {
  return (name || "").trim().split(/\s+/)[0] || "there";
}

function rupees(n: number | string): string {
  const v = Number(n);
  return `₹${Number.isFinite(v) ? v.toLocaleString("en-IN") : n}`;
}

// A short reference the customer can quote, taken from the record id.
function reference(id?: string | null): string {
  return id ? String(id).replace(/-/g, "").slice(0, 8).toUpperCase() : "";
}

// "2027-01-16" -> "Sat, 16 Jan 2027"
function formatDateOnly(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00+05:30`);
  if (isNaN(d.getTime())) return String(dateStr);
  const parts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).formatToParts(d);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("weekday")}, ${get("day")} ${get("month")} ${get("year")}`;
}

function addressToText(address: unknown): string {
  if (typeof address === "string") return address;
  if (address && typeof address === "object") {
    return Object.values(address as Record<string, unknown>).filter(Boolean).join(", ");
  }
  return "";
}

function cleanRows(rows: Row[]): [string, string[]][] {
  const out: [string, string[]][] = [];
  for (const [label, value] of rows) {
    const list = (Array.isArray(value) ? value : [value])
      .map((v) => (v === null || v === undefined ? "" : String(v).trim()))
      .filter(Boolean);
    if (list.length) out.push([label, list]);
  }
  return out;
}

// ---- Email layout -----------------------------------------------------------

interface EmailContent {
  heading: string;
  intro: string;
  rows: Row[];
  paragraphs?: Para[];
  button?: { label: string; url: string };
  footerNote?: string;
}

function renderEmail(c: EmailContent): { html: string; text: string } {
  const rows = cleanRows(c.rows);
  const paragraphs = c.paragraphs ?? [];

  // Plain-text version (used by mail apps that do not show HTML)
  const textParts: string[] = [c.heading, "", c.intro, ""];
  for (const [label, values] of rows) {
    textParts.push(`${label}: ${values.join(", ")}`);
  }
  if (rows.length) textParts.push("");
  for (const p of paragraphs) {
    textParts.push(p.link ? `${p.text} ${p.link.url}` : p.text, "");
  }
  if (c.button) textParts.push(`${c.button.label}: ${c.button.url}`, "");
  if (c.footerNote) textParts.push(c.footerNote, "");
  textParts.push(
    `${BUSINESS_NAME} by ${OWNER_NAME}, ${OWNER_LOCATION}`,
    `${CONTACT_EMAIL} | WhatsApp ${CONTACT_PHONE_DISPLAY} (${CONTACT_WHATSAPP_URL})`
  );
  const text = textParts.join("\n").trim() + "\n";

  const rowsHtml = rows
    .map(
      ([label, values]) => `
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eee7f6;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#6b5b8a;width:38%;vertical-align:top;">${esc(label)}</td>
          <td style="padding:10px 0;border-bottom:1px solid #eee7f6;font-family:Arial,Helvetica,sans-serif;font-size:17px;color:#2a2140;vertical-align:top;">${values.map(esc).join("<br>")}</td>
        </tr>`
    )
    .join("");

  const parasHtml = paragraphs
    .map(
      (p) => `
      <p style="margin:0 0 16px 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#2a2140;">
        ${esc(p.text)}${
          p.link
            ? ` <a href="${esc(p.link.url)}" style="color:#7b5ea7;text-decoration:underline;">${esc(p.link.label)}</a>`
            : ""
        }
      </p>`
    )
    .join("");

  const buttonHtml = c.button
    ? `
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 8px 0;">
        <tr>
          <td style="background:#7b5ea7;border-radius:4px;">
            <a href="${esc(c.button.url)}" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#ffffff;text-decoration:none;letter-spacing:0.5px;">${esc(c.button.label)}</a>
          </td>
        </tr>
      </table>`
    : "";

  const footerHtml = c.footerNote
    ? `<p style="margin:0 0 8px 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#6b5b8a;">${esc(c.footerNote)}</p>`
    : "";

  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(c.heading)}</title></head>
<body style="margin:0;padding:0;background:#f3eefa;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3eefa;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border:1px solid #e3d9f2;border-radius:8px;">
          <tr>
            <td style="background:#1e1636;padding:28px 32px;text-align:center;border-radius:8px 8px 0 0;">
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:5px;color:#f0e9fa;">ASTROTAROT</div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:3px;color:#e8a0bb;margin-top:8px;">BY ${esc(OWNER_NAME.toUpperCase())}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 16px 0;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:normal;color:#1e1636;">${esc(c.heading)}</h1>
              <p style="margin:0 0 20px 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#2a2140;">${esc(c.intro)}</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px 0;border-top:1px solid #eee7f6;">${rowsHtml}
              </table>
              ${parasHtml}
              ${buttonHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px 28px 32px;border-top:1px solid #eee7f6;">
              ${footerHtml}
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#6b5b8a;">${esc(BUSINESS_NAME)} by ${esc(OWNER_NAME)}, ${esc(OWNER_LOCATION)}<br>${esc(CONTACT_EMAIL)} | <a href="${esc(CONTACT_WHATSAPP_URL)}" style="color:#7b5ea7;text-decoration:underline;">WhatsApp ${esc(CONTACT_PHONE_DISPLAY)}</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { html, text };
}

// ---- Sending ----------------------------------------------------------------

interface Outgoing {
  to: string;
  subject: string;
  content: EmailContent;
  fromName: string;
  replyTo?: string;
  label: string; // used only in log messages
}

async function sendAll(messages: Outgoing[]): Promise<void> {
  const user = process.env.ALERT_EMAIL_USER;
  const pass = process.env.ALERT_EMAIL_APP_PASSWORD;

  if (!user || !pass) {
    console.warn("[notify] Emails skipped: ALERT_EMAIL_USER / ALERT_EMAIL_APP_PASSWORD are not set.");
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 8000,
    });

    // Sent side by side so the customer's payment screen is not kept waiting.
    await Promise.all(
      messages.map(async (m) => {
        try {
          const { html, text } = renderEmail(m.content);
          await transporter.sendMail({
            from: `${m.fromName} <${user}>`,
            to: m.to,
            replyTo: m.replyTo,
            subject: m.subject,
            text,
            html,
          });
        } catch (err) {
          console.error(`[notify] ${m.label} email failed:`, err);
        }
      })
    );
  } catch (err) {
    console.error("[notify] Email setup failed:", err);
  }
}

function alertTarget(): string | null {
  const to = process.env.ALERT_EMAIL_TO || process.env.ALERT_EMAIL_USER;
  return to || null;
}

function adminButton() {
  return { label: "Open the admin dashboard", url: `${SITE_URL}/admin` };
}

// ---- Bookings ---------------------------------------------------------------

export async function notifyBooking(b: {
  name: string;
  phone: string;
  email?: string | null;
  pkg: string;
  slotStart: string;
  amount?: number;
  coupon?: string | null;
  bookingId?: string | null;
}) {
  try {
    const pkg = packageLabel(b.pkg);
    const when = formatSessionTime(b.slotStart);
    const paid = b.amount !== undefined ? rupees(b.amount) : "";
    const messages: Outgoing[] = [];

    const to = alertTarget();
    if (to) {
      messages.push({
        label: "Booking alert",
        to,
        fromName: `${BUSINESS_NAME} Alerts`,
        subject: `New booking: ${b.name}`,
        content: {
          heading: "New booking",
          intro: "A session has been booked and paid for.",
          rows: [
            ["Client", b.name],
            ["Phone", b.phone],
            ["Email", b.email],
            ["Package", pkg],
            ["Session time", when],
            ["Amount paid", paid],
            ["Coupon", b.coupon],
            ["Reference", reference(b.bookingId)],
          ],
          button: adminButton(),
        },
      });
    }

    if (isEmail(b.email)) {
      messages.push({
        label: "Booking confirmation",
        to: b.email.trim(),
        fromName: BUSINESS_NAME,
        replyTo: CONTACT_EMAIL,
        subject: `Your ${BUSINESS_NAME} session is confirmed`,
        content: {
          heading: "Your session is confirmed",
          intro: `Hi ${firstName(b.name)}, thank you for booking with ${BUSINESS_NAME}. Your payment has been received and your session is booked.`,
          rows: [
            ["Package", pkg],
            ["Date and time", when],
            ["Amount paid", paid],
            ["Coupon", b.coupon],
            ["Reference", reference(b.bookingId)],
          ],
          paragraphs: [
            {
              text: `${OWNER_FIRST_NAME} will reach out to you on WhatsApp Video at your scheduled time. Please keep your WhatsApp number (${b.phone}) available then.`,
            },
            {
              text: `To reschedule or ask anything, message us on WhatsApp at ${CONTACT_PHONE_DISPLAY} or reply to this email. Our cancellation and refund terms are here:`,
              link: { label: "Cancellation and Refund Policy", url: `${SITE_URL}/refund` },
            },
          ],
          footerNote: "You are receiving this email because you booked a session on astrotarot.in.",
        },
      });
    }

    await sendAll(messages);
  } catch (err) {
    console.error("[notify] notifyBooking failed:", err);
  }
}

// ---- Shop orders ------------------------------------------------------------

export async function notifyOrder(o: {
  name: string;
  phone: string;
  email?: string | null;
  address: unknown;
  items: unknown;
  total: number;
  orderId?: string | null;
}) {
  try {
    const itemLines = Array.isArray(o.items)
      ? o.items.map((i: { name?: string; qty?: number; unit_price?: number }) => {
          const qty = i.qty ?? 1;
          const line = `${i.name ?? "Item"} x ${qty}`;
          return typeof i.unit_price === "number" ? `${line} (${rupees(i.unit_price * qty)})` : line;
        })
      : [];
    const address = addressToText(o.address);
    const messages: Outgoing[] = [];

    const to = alertTarget();
    if (to) {
      messages.push({
        label: "Order alert",
        to,
        fromName: `${BUSINESS_NAME} Alerts`,
        subject: `New shop order: ${o.name}`,
        content: {
          heading: "New shop order",
          intro: "An order has been placed and paid for.",
          rows: [
            ["Customer", o.name],
            ["Phone", o.phone],
            ["Email", o.email],
            ["Items", itemLines],
            ["Total paid", rupees(o.total)],
            ["Ship to", address],
            ["Reference", reference(o.orderId)],
          ],
          button: adminButton(),
        },
      });
    }

    if (isEmail(o.email)) {
      messages.push({
        label: "Order confirmation",
        to: o.email.trim(),
        fromName: BUSINESS_NAME,
        replyTo: CONTACT_EMAIL,
        subject: `Your ${BUSINESS_NAME} order is confirmed`,
        content: {
          heading: "Your order is confirmed",
          intro: `Hi ${firstName(o.name)}, thank you for your order. Your payment has been received.`,
          rows: [
            ["Items", itemLines],
            ["Total paid", rupees(o.total)],
            ["Delivery address", address],
            ["Reference", reference(o.orderId)],
          ],
          paragraphs: [
            {
              text: "Orders are packed and handed to the courier within 2 to 3 business days of payment. Delivery usually takes 4 to 8 business days after dispatch. We will share tracking details on WhatsApp or email once your order is dispatched.",
            },
            {
              text: `Questions about your order? Message us on WhatsApp at ${CONTACT_PHONE_DISPLAY} or reply to this email. Our shipping terms are here:`,
              link: { label: "Shipping Policy", url: `${SITE_URL}/shipping` },
            },
          ],
          footerNote: "You are receiving this email because you placed an order on astrotarot.in.",
        },
      });
    }

    await sendAll(messages);
  } catch (err) {
    console.error("[notify] notifyOrder failed:", err);
  }
}

// ---- Workshop enrolments ----------------------------------------------------

export async function notifyWorkshop(w: {
  name: string;
  phone: string;
  email?: string | null;
  batchDate: string;
  amount: number;
  enrollmentId?: string | null;
}) {
  try {
    const batch = formatDateOnly(w.batchDate);
    const messages: Outgoing[] = [];

    const to = alertTarget();
    if (to) {
      messages.push({
        label: "Workshop alert",
        to,
        fromName: `${BUSINESS_NAME} Alerts`,
        subject: `New workshop enrolment: ${w.name}`,
        content: {
          heading: "New workshop enrolment",
          intro: "Someone has enrolled in the workshop and paid.",
          rows: [
            ["Name", w.name],
            ["Phone", w.phone],
            ["Email", w.email],
            ["Batch starts", batch],
            ["Amount paid", rupees(w.amount)],
            ["Reference", reference(w.enrollmentId)],
          ],
          button: adminButton(),
        },
      });
    }

    if (isEmail(w.email)) {
      messages.push({
        label: "Workshop confirmation",
        to: w.email.trim(),
        fromName: BUSINESS_NAME,
        replyTo: CONTACT_EMAIL,
        subject: `You are enrolled in the ${BUSINESS_NAME} workshop`,
        content: {
          heading: "You are enrolled",
          intro: `Hi ${firstName(w.name)}, thank you for joining the ${BUSINESS_NAME} workshop. Your payment has been received and your place is confirmed.`,
          rows: [
            ["Workshop", "Tarot Workshop: Beginner to Pro"],
            ["Batch starts", batch],
            ["Amount paid", rupees(w.amount)],
            ["Reference", reference(w.enrollmentId)],
          ],
          paragraphs: [
            {
              text: `${OWNER_FIRST_NAME} will reach out on WhatsApp (${w.phone}) with your batch details.`,
            },
            {
              text: `Questions? Message us on WhatsApp at ${CONTACT_PHONE_DISPLAY} or reply to this email. Our cancellation and refund terms are here:`,
              link: { label: "Cancellation and Refund Policy", url: `${SITE_URL}/refund` },
            },
          ],
          footerNote: "You are receiving this email because you enrolled in a workshop on astrotarot.in.",
        },
      });
    }

    await sendAll(messages);
  } catch (err) {
    console.error("[notify] notifyWorkshop failed:", err);
  }
}
