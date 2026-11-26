import { Buffer } from "node:buffer";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

const SITE = "https://sidcompagnon.com";
const RESEND = "https://api.resend.com/emails";
const MAX_BODY = 2048;
const hash = (token) => createHash("sha256").update(token).digest("hex");

function normalizeEmail(value) {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254) return null;
  const [local, domain, extra] = email.split("@");
  if (extra !== undefined || !local || local.length > 64 || !domain) return null;
  if (!/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/.test(local)) return null;
  if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain)) return null;
  return email;
}

async function readJson(req) {
  if (!req.body || Number(req.headers.get("content-length")) > MAX_BODY) return null;
  const reader = req.body.getReader();
  try {
    const buffer = new Uint8Array(MAX_BODY);
    let size = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (size + value.length > MAX_BODY) {
        await reader.cancel();
        return null;
      }
      buffer.set(value, size);
      size += value.length;
    }
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, size)));
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export function createHandler(env, fetcher = fetch) {
  const url = env("SUPABASE_URL");
  const anon = env("SUPABASE_ANON_KEY");
  const service = env("SUPABASE_SERVICE_ROLE_KEY");
  const mailKey = env("RESEND_API_KEY");
  const recipient = env("SIDMAIL_ADMIN_EMAIL") || "sidcorp.contact@gmail.com";
  const sender = env("RESEND_FROM") || "onboarding@resend.dev";

  async function database(path, body) {
    const response = await fetcher(new URL("/rest/v1/" + path, url), {
      method: body ? "POST" : "GET",
      headers: { apikey: service, Authorization: "Bearer " + service, "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("database");
    return response.json();
  }

  async function authenticatedUser(req) {
    const authorization = req.headers.get("authorization");
    if (!/^Bearer [^\s]+$/i.test(authorization ?? "")) return null;
    const response = await fetcher(new URL("/auth/v1/user", url), {
      headers: { apikey: anon, Authorization: authorization },
      signal: AbortSignal.timeout(8000),
    });
    if ([400, 401, 403].includes(response.status)) return null;
    if (!response.ok) throw new Error("auth");
    const user = await response.json();
    return typeof user.id === "string" ? user : null;
  }

  return async function handle(req) {
    const origin = req.headers.get("origin");
    const local = /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d{1,5})?$/.test(origin ?? "");
    const headers = new Headers({ Vary: "Origin", "Cache-Control": "no-store" });
    if (origin === SITE || local) headers.set("Access-Control-Allow-Origin", origin);
    const json = (body, status = 200) => Response.json(body, { status, headers });
    const error = (code, status) => json({ error: code }, status);
    if (origin && !headers.has("Access-Control-Allow-Origin")) return error("origin_denied", 403);
    if (req.method === "OPTIONS") {
      headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
      headers.set("Access-Control-Allow-Headers", "authorization, x-client-info, apikey, content-type");
      return new Response(null, { status: 204, headers });
    }
    if (req.method !== "POST") {
      headers.set("Allow", "POST, OPTIONS");
      return error("method_not_allowed", 405);
    }
    const body = await readJson(req);
    if (!body || !["status", "request", "decide"].includes(body.action)) return error("invalid_request", 400);

    try {
      if (body.action === "decide") {
        if (typeof body.token !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(body.token)
          || !["approve", "refuse"].includes(body.decision)) return error("invalid_request", 400);
        const tokenHash = hash(body.token);
        const [row] = await database("mail_access?select=user_id,token_hash&token_hash=eq." + tokenHash);
        if (!row || !timingSafeEqual(Buffer.from(tokenHash, "hex"), Buffer.from(row.token_hash, "hex"))) {
          return error("invalid_token", 404);
        }
        const gmail = await database("rpc/mail_access_decide", {
          p_user_id: row.user_id,
          p_token_hash: tokenHash,
          p_status: body.decision === "approve" ? "approved" : "refused",
        });
        return gmail ? json({ ok: true, gmail, decision: body.decision }) : error("invalid_token", 404);
      }

      const user = await authenticatedUser(req);
      if (!user) return error("unauthorized", 401);
      if (body.action === "status") {
        const [row] = await database("mail_access?select=status,gmail,requested_at&user_id=eq." + encodeURIComponent(user.id));
        return json(row ?? { status: "none" });
      }

      const gmail = normalizeEmail(body.gmail);
      if (!gmail) return error("invalid_email", 400);
      const accountEmail = normalizeEmail(user.email);
      if (!accountEmail) return error("missing_account_email", 400);
      if (!mailKey || !normalizeEmail(recipient)) return error("mail_unavailable", 503);

      const token = randomBytes(32).toString("base64url");
      const result = await database("rpc/mail_access_reserve", {
        p_user_id: user.id, p_gmail: gmail, p_token_hash: hash(token),
      });
      if (result === "approved") return error("already_approved", 409);
      if (result === "rate_limited") return error("rate_limited", 429);
      if (result !== "pending") throw new Error("reservation");

      const text = [
        "Compte Sid'Compagnon : " + accountEmail,
        "Adresse demandée : " + gmail,
        "Date (UTC) : " + new Date().toISOString(),
        "",
        "1. Ajoute l'adresse dans Google Cloud → Audience → Utilisateurs de test.",
        "2. Touche : " + SITE + "/acces-mail#t=" + token,
      ].join("\n");
      try {
        const response = await fetcher(RESEND, {
          method: "POST",
          headers: { Authorization: "Bearer " + mailKey, "Content-Type": "application/json" },
          body: JSON.stringify({ from: sender, to: [recipient], subject: "Sid'Mail : demande d'accès", text }),
          signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) return error("mail_unavailable", 502);
      } catch {
        return error("mail_unavailable", 502);
      }
      return json({ status: "pending" });
    } catch {
      return error("server_error", 500);
    }
  };
}
