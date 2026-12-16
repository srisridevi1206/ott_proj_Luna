import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";
import fs from "node:fs";

const app = express();
const port = process.env.PORT || 5000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataFile = path.resolve(__dirname, "data.json");

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ success: true, data: { status: "ok", service: "luma-api" } });
});

const users = new Map();
const sessions = new Map();
const subscriptions = new Map();

function readStore() {
  if (process.env.VERCEL) return;
  if (!fs.existsSync(dataFile)) return;
  try {
    const stored = JSON.parse(fs.readFileSync(dataFile, "utf8"));
    for (const user of stored.users || []) users.set(user.email, user);
    for (const [userId, subscription] of stored.subscriptions || []) subscriptions.set(userId, subscription);
  } catch {
    console.error("Could not read server/data.json; using an empty store.");
  }
}

function writeStore() {
  if (process.env.VERCEL) return;
  fs.writeFileSync(dataFile, JSON.stringify({
    users: [...users.values()],
    subscriptions: [...subscriptions.entries()],
  }, null, 2));
}

if (process.env.VERCEL) {
  console.warn("Vercel demo storage is in-memory only; use a database for persistent accounts.");
}

function passwordHash(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash };
}

function passwordMatches(password, stored) {
  if (!stored?.salt || !stored?.hash) return false;
  const hash = crypto.scryptSync(password, stored.salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(stored.hash, "hex"));
}

readStore();

app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ success: false, error: "Name, email and password are required" });
  if (users.has(email.toLowerCase())) return res.status(409).json({ success: false, error: "Email is already registered" });
  const user = { id: crypto.randomUUID(), name, email: email.toLowerCase(), verified: false, profiles: [{ id: 1, name, kids: false }], admin: email.toLowerCase() === "admin@luma.test", passwordHash: passwordHash(password) };
  users.set(user.email, user);
  writeStore();
  res.status(201).json({ success: true, data: { id: user.id, name: user.name, email: user.email, verified: false } });
});

app.post("/api/auth/verify", (req, res) => {
  const user = users.get(String(req.body.email || "").toLowerCase());
  if (!user) return res.status(404).json({ success: false, error: "User not found" });
  user.verified = true;
  writeStore();
  res.json({ success: true, data: { verified: true } });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.get(String(email || "").toLowerCase());
  if (!user || !passwordMatches(password || "", user.passwordHash)) {
    return res.status(401).json({ success: false, error: "Invalid email or password" });
  }
  const token = crypto.randomUUID();
  sessions.set(token, user.id);
  res.json({ success: true, data: { token, user: { id: user.id, name: user.name, email: user.email, verified: user.verified, admin: user.admin, profiles: user.profiles } } });
});

app.post("/api/profiles", (req, res) => {
  const { userId, name, kids } = req.body;
  const entry = [...users.values()].find((user) => user.id === userId);
  if (!entry) return res.status(404).json({ success: false, error: "User not found" });
  const profile = { id: crypto.randomUUID(), name, kids: Boolean(kids) };
  entry.profiles.push(profile);
  writeStore();
  res.status(201).json({ success: true, data: profile });
});

app.post("/api/payments/razorpay/test-order", (req, res) => {
  const { plan, userId } = req.body;
  if (!plan) return res.status(400).json({ success: false, error: "Plan is required" });
  res.json({ success: true, data: { keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_demo", orderId: `order_test_${crypto.randomUUID()}`, amount: plan === "Premium" ? 49900 : 29900, currency: "INR", autopayEnabled: true, testMode: true, userId } });
});

app.post("/api/subscriptions", (req, res) => {
  const { userId, plan, renews } = req.body;
  subscriptions.set(userId || "guest", { plan: plan || "Free", renews: Boolean(renews), updatedAt: new Date().toISOString() });
  writeStore();
  res.json({ success: true, data: subscriptions.get(userId || "guest") });
});

app.post("/api/notifications/email", async (req, res) => {
  const { email, subject, message } = req.body;
  if (!email || !subject) return res.status(400).json({ success: false, error: "Email and subject are required" });
  const { EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PRIVATE_KEY } = process.env;
  if (!EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
    return res.status(503).json({ success: false, error: "EmailJS is not configured", data: { provider: "EmailJS", configured: false } });
  }
  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        ...(EMAILJS_PRIVATE_KEY ? { accessToken: EMAILJS_PRIVATE_KEY } : {}),
        template_params: { to_email: email, subject, message: message || subject, from_name: "Luma" },
      }),
    });
    if (!response.ok) throw new Error(`EmailJS returned ${response.status}`);
    res.json({ success: true, data: { delivered: true, provider: "EmailJS", email, subject } });
  } catch (error) {
    res.status(502).json({ success: false, error: "Email delivery failed", data: { provider: "EmailJS" } });
  }
});

app.use("/api", (_req, res) => {
  res.status(404).json({ success: false, error: "API endpoint not found" });
});

app.use(express.static(path.resolve(__dirname, "../dist")));
app.get("*", (_req, res) => {
  res.sendFile(path.resolve(__dirname, "../dist/index.html"));
});

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  app.listen(port, () => {
    console.log(`Luma API listening on http://localhost:${port}`);
  });
}

export default app;
