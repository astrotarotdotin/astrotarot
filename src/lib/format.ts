// Small display helpers shared by the admin pages and the emails.
// No server-only code in here, so it is safe to import from client components.

// The names customers see on the Book page. Keep these in step with that page.
const PACKAGE_LABELS: Record<string, string> = {
  quick_clarity: "Quick Clarity",
  detailed: "Detailed Reading",
  emergency: "Emergency Reading",
};

// "quick_clarity" -> "Quick Clarity". Unknown ids are tidied up as well,
// so a package added later still shows with capital letters.
export function packageLabel(id: string | null | undefined): string {
  if (!id) return "";
  if (PACKAGE_LABELS[id]) return PACKAGE_LABELS[id];
  return id
    .replace(/_/g, " ")
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

// "Thu, 17 Dec 2026, 3:30 pm IST". Always India time, whichever device is used.
export function formatSessionTime(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  const parts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(d);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("weekday")}, ${get("day")} ${get("month")} ${get("year")}, ${get("hour")}:${get("minute")} ${get("dayPeriod").toLowerCase()} IST`;
}
