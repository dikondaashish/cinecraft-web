/**
 * Receives the "Book a shoot" form and passes it on. Configure at least one of these in the
 * hosting environment (see README):
 *
 *   RESEND_API_KEY + ENQUIRY_TO_EMAIL (+ ENQUIRY_FROM_EMAIL)  sends the enquiry as an email via resend.com
 *   ENQUIRY_WEBHOOK_URL                                      posts it as JSON (Google Sheets Apps Script,
 *                                                            Zapier, Make, Slack, Discord, a CRM…)
 *
 * The form shows "Your shoot request is in" only when one of them accepted it. With neither set,
 * the route answers 503 and the form tells the visitor it was not sent, keeping what they typed.
 */

type Enquiry = { name: string; phone: string; service: string; date: string; venue: string; note: string };

const clean = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);

// a small in-memory limiter: 5 enquiries a minute from one address per server instance
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
};

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(e: Enquiry) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) return null;
  const from = process.env.ENQUIRY_FROM_EMAIL || "Cinecraft Media website <onboarding@resend.dev>";
  const rows = Object.entries(e)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#675e51">${k}</td><td style="padding:4px 0">${escape(v) || "—"}</td></tr>`)
    .join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      subject: `Shoot enquiry: ${e.service}, ${e.date} (${e.name})`,
      html: `<p>New enquiry from the website.</p><table>${rows}</table><p><a href="https://wa.me/${e.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}">Reply on WhatsApp</a></p>`,
      text: Object.entries(e).map(([k, v]) => `${k}: ${v}`).join("\n"),
    }),
  });
  return res.ok;
}

async function sendWebhook(e: Enquiry) {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...e, receivedAt: new Date().toISOString(), source: "website" }),
  });
  return res.ok;
}

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  if (limited(ip)) return Response.json({ ok: false, error: "Too many requests" }, { status: 429 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  const e: Enquiry = {
    name: clean(form.get("name"), 80),
    phone: clean(form.get("phone"), 20),
    service: clean(form.get("service"), 80),
    date: clean(form.get("date"), 60),
    venue: clean(form.get("venue"), 120),
    note: clean(form.get("note"), 1200),
  };

  const digits = e.phone.replace(/\D/g, "");
  const errors: Record<string, string> = {};
  if (!e.name) errors.name = "Write the name we should ask for.";
  if (digits.length < 10 || digits.length > 13) errors.phone = "Write a 10-digit mobile number.";
  if (!e.service) errors.service = "Choose what you want shot.";
  if (!e.date) errors.date = "Write the day, or the month if it is not fixed.";
  if (!e.venue) errors.venue = "Write the venue or the town.";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const results = await Promise.allSettled([sendEmail(e), sendWebhook(e)]);
  const outcomes = results.map((r) => (r.status === "fulfilled" ? r.value : false));
  if (outcomes.every((o) => o === null)) {
    console.error("enquiry: no delivery configured (set RESEND_API_KEY + ENQUIRY_TO_EMAIL or ENQUIRY_WEBHOOK_URL)");
    return Response.json({ ok: false, error: "Enquiries are not configured" }, { status: 503 });
  }
  if (!outcomes.some((o) => o === true)) {
    console.error("enquiry: delivery failed", results);
    return Response.json({ ok: false, error: "Delivery failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
