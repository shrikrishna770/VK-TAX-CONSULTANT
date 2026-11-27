/**
 * Lead capture endpoint.
 *
 * Leads are delivered by Web3Forms (https://web3forms.com). Set WEB3FORMS_ACCESS_KEY in
 * .env.local / the hosting dashboard — see .env.example. The request succeeds only if
 * Web3Forms accepted the lead, so a lead is never silently lost.
 */

import { ALL_SERVICES } from "../../data/site";

const MAX = { fullName: 100, email: 150, phone: 20, service: 100, message: 2000, page: 200 };
const ALLOWED_SERVICES = new Set([...ALL_SERVICES.map((s) => s.title), "Other / Not sure"]);

// Best-effort, per-instance rate limit (5 submissions / 10 min / IP).
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

// Trim, drop control characters (prevents header/subject injection) and cap length.
const clean = (v, max) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max) : "");

// Only accept same-site relative paths for the "page" field.
const cleanPage = (v) => {
  const s = clean(v, MAX.page);
  return /^\/[\w\-./?=&%#]*$/.test(s) ? s : "";
};

// Reject cross-site browser posts. Requests without an Origin header (curl, same-origin GET-less) are left to the other checks.
function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

function normalisePhone(raw) {
  const digits = raw.replace(/\D/g, "");
  const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.replace(/^0/, "");
  return /^[6-9]\d{9}$/.test(local) ? `+91${local}` : null;
}

function validate(body) {
  const lead = {
    fullName: clean(body.fullName, MAX.fullName),
    email: clean(body.email, MAX.email).toLowerCase(),
    phone: clean(body.phone, MAX.phone),
    service: clean(body.service, MAX.service),
    message: clean(body.message, MAX.message),
    page: cleanPage(body.page),
  };
  const errors = {};

  if (lead.fullName.length < 2 || !/\p{L}/u.test(lead.fullName)) errors.fullName = "Please enter your name.";
  lead.fullName = lead.fullName.replace(/\s+/g, " ");
  // Link-spam guard: genuine enquiries rarely contain more than one URL.
  if ((lead.message.match(/https?:\/\/|www\./gi) || []).length > 1) errors.message = "Please remove links from your message.";
  const phone = normalisePhone(lead.phone);
  if (!phone) errors.phone = "Please enter a valid 10-digit mobile number.";
  else lead.phone = phone;
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) errors.email = "Please enter a valid email address.";
  if (!ALLOWED_SERVICES.has(lead.service)) errors.service = "Please select a service.";
  if (body.consent !== true) errors.consent = "Please agree to be contacted.";

  return { lead, errors };
}

async function sendToWeb3Forms(lead, accessKey) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New enquiry: ${lead.service} — ${lead.fullName}`,
      from_name: "VK Tax Consultant Website",
      name: lead.fullName,
      phone: lead.phone,
      email: lead.email || "Not provided",
      service: lead.service,
      message: lead.message || "Callback requested",
      page: lead.page || "/",
      received_at: lead.receivedAt,
    }),
    signal: AbortSignal.timeout(8000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(data.message || `Web3Forms responded ${res.status}`);
  }
  return true;
}

export const config = { api: { bodyParser: { sizeLimit: "10kb" } } };

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed" });
  }

  if (!sameOrigin(req)) return res.status(403).json({ message: "Forbidden." });
  if (!String(req.headers["content-type"] || "").includes("application/json")) {
    return res.status(415).json({ message: "Unsupported content type." });
  }

  const body = req.body && typeof req.body === "object" && !Array.isArray(req.body) ? req.body : null;
  if (!body) return res.status(400).json({ message: "Invalid request." });

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (body.company_website) return res.status(200).json({ message: "Success" });

  const ip = req.headers["x-real-ip"] || (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket?.remoteAddress || "unknown";
  if (rateLimited(ip)) {
    return res.status(429).json({ message: "Too many requests. Please call or WhatsApp us instead." });
  }

  const { lead, errors } = validate(body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ message: "Please correct the highlighted fields.", errors });
  }
  lead.receivedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[dev] WEB3FORMS_ACCESS_KEY not set. Lead received:", { ...lead, phone: "***", email: "***" });
      return res.status(200).json({ message: "Success" });
    }
    console.error("WEB3FORMS_ACCESS_KEY is not configured; lead could not be delivered.");
    return res.status(502).json({ message: "We could not send your request. Please call or WhatsApp us." });
  }

  try {
    await sendToWeb3Forms(lead, accessKey);
    return res.status(200).json({ message: "Success" });
  } catch (err) {
    console.error("Lead delivery failed:", err?.message);
  }
  return res.status(502).json({ message: "We could not send your request. Please call or WhatsApp us." });
}
