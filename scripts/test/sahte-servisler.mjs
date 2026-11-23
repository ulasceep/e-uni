// SADECE YEREL TEST: Supabase Auth (GoTrue), NVİ KPSPublic ve PayTR get-token servislerinin basit taklitleri.
// Kullanım: node scripts/test/sahte-servisler.mjs  (DATABASE_URL gerekli)
import http from "node:http";
import { createHash, createHmac, randomUUID } from "node:crypto";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL ?? "postgres://postgres:postgres@localhost:5432/euni");
const JWT_GIZLI = "yerel-test-gizli";
const OTO_ONAY = process.env.SAHTE_OTO_ONAY !== "0";
const b64u = (o) => Buffer.from(typeof o === "string" ? o : JSON.stringify(o)).toString("base64url");
const jwt = (p) => { const h = b64u({ alg: "HS256", typ: "JWT" }); const b = b64u(p); return `${h}.${b}.${createHmac("sha256", JWT_GIZLI).update(`${h}.${b}`).digest("base64url")}`; };
const jwtCoz = (t) => { try { const [h, b, s] = t.split("."); if (createHmac("sha256", JWT_GIZLI).update(`${h}.${b}`).digest("base64url") !== s) return null; return JSON.parse(Buffer.from(b, "base64url")); } catch { return null; } };
const sifreOzet = (s) => createHash("sha256").update(s).digest("hex");
const yenilemeler = new Map();

const kullaniciJson = (u) => ({
  id: u.id, aud: "authenticated", role: "authenticated", email: u.email,
  email_confirmed_at: u.email_confirmed_at, confirmed_at: u.email_confirmed_at, created_at: u.created_at, updated_at: u.created_at,
  app_metadata: { provider: "email", providers: ["email"] }, user_metadata: {},
  identities: [{ id: u.id, user_id: u.id, identity_id: u.id, provider: "email", identity_data: { email: u.email, sub: u.id }, created_at: u.created_at }],
});
const oturum = (u) => {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const rt = randomUUID();
  yenilemeler.set(rt, u.id);
  return { access_token: jwt({ sub: u.id, email: u.email, role: "authenticated", aud: "authenticated", exp, iat: exp - 3600 }), token_type: "bearer", expires_in: 3600, expires_at: exp, refresh_token: rt, user: kullaniciJson(u) };
};
const govde = (req) => new Promise((r) => { let d = ""; req.on("data", (c) => (d += c)); req.on("end", () => r(d)); });
const json = (res, kod, o) => { res.writeHead(kod, { "content-type": "application/json" }); res.end(JSON.stringify(o)); };
const hata = (res, kod, code, msg) => json(res, kod, { code: kod, error_code: code, msg });

// ---- GoTrue (54321) ----
http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const yol = url.pathname.replace(/^\/auth\/v1/, "");
  const g = await govde(req);
  const veri = g ? JSON.parse(g) : {};
  try {
    if (req.method === "POST" && yol === "/signup") {
      const [var_] = await sql`select * from auth.users where email = ${veri.email}`;
      if (var_) return OTO_ONAY ? hata(res, 422, "user_already_exists", "User already registered") : json(res, 200, { ...kullaniciJson(var_), identities: [] });
      if (String(veri.password).length < 6) return hata(res, 422, "weak_password", "weak");
      const [u] = await sql`insert into auth.users (email, encrypted_password, email_confirmed_at) values (${veri.email}, ${sifreOzet(veri.password)}, ${OTO_ONAY ? new Date() : null}) returning *`;
      return json(res, 200, OTO_ONAY ? oturum(u) : kullaniciJson(u));
    }
    if (req.method === "POST" && yol === "/token") {
      const tur = url.searchParams.get("grant_type");
      if (tur === "password") {
        const [u] = await sql`select * from auth.users where email = ${veri.email}`;
        if (!u || u.encrypted_password !== sifreOzet(veri.password)) return hata(res, 400, "invalid_credentials", "Invalid login credentials");
        if (!u.email_confirmed_at) return hata(res, 400, "email_not_confirmed", "Email not confirmed");
        return json(res, 200, oturum(u));
      }
      if (tur === "refresh_token") {
        const id = yenilemeler.get(veri.refresh_token);
        if (!id) return hata(res, 400, "refresh_token_not_found", "Invalid Refresh Token");
        const [u] = await sql`select * from auth.users where id = ${id}`;
        return u ? json(res, 200, oturum(u)) : hata(res, 400, "user_not_found", "x");
      }
    }
    const bearer = (req.headers.authorization ?? "").replace(/^Bearer /, "");
    if (yol === "/user" && req.method === "GET") {
      const p = jwtCoz(bearer);
      if (!p) return hata(res, 401, "bad_jwt", "invalid JWT");
      const [u] = await sql`select * from auth.users where id = ${p.sub}`;
      return u ? json(res, 200, kullaniciJson(u)) : hata(res, 403, "user_not_found", "User from sub claim in JWT does not exist");
    }
    if (yol === "/user" && req.method === "PUT") {
      const p = jwtCoz(bearer);
      if (!p) return hata(res, 401, "bad_jwt", "invalid JWT");
      const [u] = await sql`update auth.users set encrypted_password = ${sifreOzet(veri.password)} where id = ${p.sub} returning *`;
      return json(res, 200, kullaniciJson(u));
    }
    if (yol === "/logout") { res.writeHead(204); return res.end(); }
    if (yol === "/recover") return json(res, 200, {});
    return hata(res, 404, "not_found", `sahte gotrue: ${req.method} ${yol}`);
  } catch (e) {
    console.error(e);
    return hata(res, 500, "unexpected_failure", String(e));
  }
}).listen(54321, () => console.log("sahte GoTrue :54321"));

// ---- NVİ (54400): soyadı SAHTE ise false, değilse true ----
http.createServer(async (req, res) => {
  const g = await govde(req);
  const ok = req.headers.soapaction?.includes("TCKimlikNoDogrula") && /<TCKimlikNo>\d{11}<\/TCKimlikNo>/.test(g);
  const sonuc = ok && !/<Soyad>SAHTE<\/Soyad>/.test(g);
  console.log("NVİ istegi:", g.match(/<Ad>(.*?)<\/Ad>/)?.[1], g.match(/<Soyad>(.*?)<\/Soyad>/)?.[1], "->", sonuc);
  res.writeHead(200, { "content-type": "text/xml; charset=utf-8" });
  res.end(`<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><TCKimlikNoDogrulaResponse xmlns="http://tckimlik.nvi.gov.tr/WS"><TCKimlikNoDogrulaResult>${sonuc}</TCKimlikNoDogrulaResult></TCKimlikNoDogrulaResponse></soap:Body></soap:Envelope>`);
}).listen(54400, () => console.log("sahte NVİ :54400"));

// ---- PayTR get-token (54401): token hash'ini kontrol eder ----
http.createServer(async (req, res) => {
  const f = new URLSearchParams(await govde(req));
  const k = process.env.PAYTR_MERCHANT_KEY, s = process.env.PAYTR_MERCHANT_SALT;
  const hs = ["merchant_id", "user_ip", "merchant_oid", "email", "payment_amount", "user_basket", "no_installment", "max_installment", "currency", "test_mode"].map((x) => f.get(x)).join("");
  const beklenen = createHmac("sha256", k).update(hs + s).digest("base64");
  const ok = beklenen === f.get("paytr_token");
  console.log("PayTR token istegi:", f.get("merchant_oid"), f.get("payment_amount"), "hash", ok ? "OK" : "HATALI");
  json(res, 200, ok ? { status: "success", token: "sahte" + f.get("merchant_oid") } : { status: "failed", reason: "paytr_token hatalı" });
}).listen(54401, () => console.log("sahte PayTR :54401"));
