const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { test } = require("node:test");

const MINUTE = 60_000;
const DAY = 1440 * MINUTE;
const digest = (value) => createHash("sha256").update(value).digest("hex");

async function harness() {
  const { createHandler } = await import("../supabase/functions/mail-access/handler.mjs");
  let now = Date.UTC(2026, 10, 26), fail = false;
  const rows = new Map(), mail = [], calls = [];
  const env = {
    SUPABASE_URL: "https://db.test", SUPABASE_ANON_KEY: "public",
    SUPABASE_SERVICE_ROLE_KEY: "server", RESEND_API_KEY: "mail-secret",
    SIDMAIL_ADMIN_EMAIL: "admin@example.test", RESEND_FROM: "sender@example.test",
  };
  const handler = createHandler((key) => env[key], async (input, options) => {
    const url = new URL(input);
    calls.push(url.pathname);
    const body = options.body && JSON.parse(options.body);
    const auth = options.headers.Authorization;
    if (url.origin === "https://api.resend.com") {
      assert.equal(auth, "Bearer mail-secret");
      mail.push(body);
      return Response.json(fail ? { message: "rejected" } : { id: "test" }, { status: fail ? 422 : 200 });
    }
    assert.equal(url.origin, "https://db.test");
    if (url.pathname === "/auth/v1/user") {
      assert.equal(options.headers.apikey, "public");
      if (!["Bearer first", "Bearer second"].includes(auth)) return Response.json({}, { status: 401 });
      const id = auth.split(" ")[1];
      return Response.json({ id, email: id + "@example.test" });
    }
    assert.equal(auth, "Bearer server");
    if (url.pathname.endsWith("/mail_access_reserve")) {
      const row = rows.get(body.p_user_id);
      if (row?.status === "approved") return Response.json("approved");
      const attempts = (row?.attempts ?? []).filter((time) => time > now - DAY);
      if (attempts.length >= 5 || attempts.some((time) => time > now - 10 * MINUTE)) {
        return Response.json("rate_limited");
      }
      rows.set(body.p_user_id, {
        gmail: body.p_gmail, status: "pending", token_hash: body.p_token_hash,
        requested_at: new Date(now).toISOString(), attempts: [...attempts, now],
      });
      return Response.json("pending");
    }
    if (url.pathname.endsWith("/mail_access_decide")) {
      const row = rows.get(body.p_user_id);
      if (!row || row.status !== "pending" || row.token_hash !== body.p_token_hash
        || now - Date.parse(row.requested_at) >= 30 * DAY) return Response.json(null);
      row.status = body.p_status;
      row.token_hash = null;
      return Response.json(row.gmail);
    }
    assert.equal(url.pathname, "/rest/v1/mail_access");
    const id = url.searchParams.get("user_id")?.slice(3);
    if (id) {
      const row = rows.get(id);
      if (!row) return Response.json([]);
      const { gmail, status, requested_at } = row;
      return Response.json([{ gmail, status, requested_at }]);
    }
    const tokenHash = url.searchParams.get("token_hash").slice(3);
    return Response.json([...rows].filter(([, row]) => row.token_hash === tokenHash)
      .map(([user_id, row]) => ({ user_id, token_hash: row.token_hash })));
  });
  function request(body, { auth, method = "POST", origin = "https://sidcompagnon.com" } = {}) {
    return handler(new Request("https://db.test/functions/v1/mail-access", {
      method, headers: { origin, ...(auth && { authorization: "Bearer " + auth }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    }));
  }
  return {
    request, rows, mail, calls, advance: (delta) => { now += delta; },
    failDelivery: () => { fail = true; },
    submit: (gmail = "Tester@gmail.com", auth = "first") => request({ action: "request", gmail, to: "untrusted@example.test" }, { auth }),
    token: (index = -1) => mail.at(index).text.match(/acces-mail#t=([\w-]{43})/)[1],
  };
}

test("authentication, CORS, method and input checks prevent writes", async () => {
  const { request, submit, mail, calls } = await harness();
  assert.equal((await request({ action: "status" })).status, 401);
  assert.equal((await submit("person@gmail.com", "invalid")).status, 401);
  assert.equal((await request(undefined, { method: "GET" })).status, 405);
  assert.equal((await request({ action: "decide", token: "x", decision: "approve" })).status, 400);
  assert.equal((await request({ action: "status" }, { origin: "https://other.test" })).status, 403);
  const cors = await request(undefined, { method: "OPTIONS", origin: "http://localhost:8766" });
  assert.equal(cors.status, 204);
  assert.equal(cors.headers.get("access-control-allow-origin"), "http://localhost:8766");
  for (const input of ["x", "a@@gmail.com", "a..b@gmail.com", "a@-gmail.com", "a\nb@gmail.com", "a".repeat(2500)]) {
    assert.equal((await submit(input)).status, 400);
  }
  assert.equal(mail.length, 0);
  assert.ok(calls.every((path) => path === "/auth/v1/user"));
});

test("uses a fixed recipient and stores only the token hash; status is scoped", async () => {
  const { request, submit, rows, mail, token } = await harness();
  const sent = await submit("  Person@Workspace.Example  ");
  assert.equal(sent.status, 200);
  assert.deepEqual(await sent.json(), { status: "pending" });
  assert.equal(rows.get("first").token_hash, digest(token()));
  assert.ok(!JSON.stringify([...rows]).includes(token()));
  assert.deepEqual(mail[0].to, ["admin@example.test"]);
  assert.equal(mail[0].from, "sender@example.test");
  assert.equal(mail[0].html, undefined);
  assert.match(mail[0].text, /first@example\.test\nAdresse demandée : person@workspace\.example/);
  const status = await request({ action: "status" }, { auth: "first" });
  assert.equal(status.headers.get("cache-control"), "no-store");
  assert.deepEqual(await status.json(), {
    status: "pending", gmail: "person@workspace.example", requested_at: rows.get("first").requested_at,
  });
  assert.deepEqual(await (await request({ action: "status" }, { auth: "second" })).json(), { status: "none" });
});

test("reserves quota on concurrent requests and failed mail attempts", async () => {
  const { submit, mail, advance, failDelivery } = await harness();
  failDelivery();
  const pair = await Promise.all([submit(), submit()]);
  assert.deepEqual(pair.map((r) => r.status).sort(), [429, 502]);
  for (let i = 0; i < 4; i++) {
    advance(10 * MINUTE);
    assert.equal((await submit()).status, 502);
  }
  advance(10 * MINUTE);
  const limited = await submit();
  assert.equal(limited.status, 429);
  assert.deepEqual(await limited.json(), { error: "rate_limited" });
  assert.equal(mail.length, 5);
  assert.equal((await submit("same@gmail.com", "second")).status, 502);
  advance(DAY - 50 * MINUTE);
  assert.equal((await submit()).status, 502);
});

test("no GET decision, concurrent reuse fails, approved accounts cannot reapply", async () => {
  const { request, submit, token, rows } = await harness();
  await submit();
  const body = { action: "decide", token: token(), decision: "approve" };
  assert.equal((await request(undefined, { method: "GET" })).status, 405);
  assert.equal(rows.get("first").status, "pending");
  const results = await Promise.all([request(body), request({ ...body, decision: "refuse" })]);
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 404]);
  assert.deepEqual(await results.find((r) => r.ok).json(), { ok: true, gmail: "tester@gmail.com", decision: "approve" });
  assert.equal(rows.get("first").token_hash, null);
  assert.equal((await submit()).status, 409);
});

test("renewal invalidates the previous token and refusal permits a new request", async () => {
  const { request, submit, token, advance, rows } = await harness();
  await submit();
  advance(10 * MINUTE);
  await submit();
  const decide = (token) => request({ action: "decide", token, decision: "refuse" });
  assert.equal((await decide(token(0))).status, 404);
  assert.equal((await decide(token())).status, 200);
  assert.equal(rows.get("first").status, "refused");
  advance(10 * MINUTE);
  assert.equal((await submit()).status, 200);
  advance(30 * DAY);
  assert.equal((await decide(token())).status, 404);
  assert.equal(rows.get("first").status, "pending");
});
