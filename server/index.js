import express from "express";
import { createRemoteJWKSet, jwtVerify } from "jose";

const {
  VITE_KINDE_DOMAIN,
  KINDE_M2M_CLIENT_ID,
  KINDE_M2M_CLIENT_SECRET,
  PORT = 3001,
} = process.env;

if (!VITE_KINDE_DOMAIN || !KINDE_M2M_CLIENT_ID || !KINDE_M2M_CLIENT_SECRET) {
  throw new Error(
    "Set VITE_KINDE_DOMAIN, KINDE_M2M_CLIENT_ID and KINDE_M2M_CLIENT_SECRET in .env"
  );
}

const domain = VITE_KINDE_DOMAIN.replace(/\/$/, "");
const jwks = createRemoteJWKSet(new URL(`${domain}/.well-known/jwks`));

// Only signed-in users may call this API: verify the Kinde access token
// (signature, issuer and expiry) that the React app sends as a bearer token.
async function requireAuth(req, res, next) {
  try {
    const token = req.headers.authorization?.replace(/^Bearer /, "") ?? "";
    await jwtVerify(token, jwks, { issuer: domain });
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
}

// Machine-to-machine token for the Kinde Management API (client credentials).
// ponytail: asks for a new token on every call; cache it until expiry if traffic matters.
async function getManagementToken() {
  const res = await fetch(`${domain}/oauth2/token`, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: KINDE_M2M_CLIENT_ID,
      client_secret: KINDE_M2M_CLIENT_SECRET,
      audience: `${domain}/api`,
    }),
  });
  if (!res.ok) {
    throw new Error(`Kinde token request failed (${res.status}): ${await res.text()}`);
  }
  return (await res.json()).access_token;
}

const app = express();

app.get("/api/organizations", requireAuth, async (_req, res) => {
  try {
    const token = await getManagementToken();
    const kindeRes = await fetch(`${domain}/api/v1/organizations`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });
    res.status(kindeRes.status).json(await kindeRes.json());
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
