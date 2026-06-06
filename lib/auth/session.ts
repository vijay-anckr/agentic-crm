const SESSION_PAYLOAD = "crm-authenticated";
const COOKIE_NAME = "crm_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  return (
    process.env.SESSION_SECRET ||
    process.env.APP_PASSWORD ||
    "dev-session-secret-change-me"
  );
}

async function signPayload(secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(SESSION_PAYLOAD)
  );
  return Buffer.from(signature).toString("base64url");
}

export async function createSessionToken(): Promise<string> {
  return signPayload(getSessionSecret());
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  try {
    const expected = await createSessionToken();
    return token === expected;
  } catch {
    return false;
  }
}

export function verifyPassword(password: string): boolean {
  const appPassword = process.env.APP_PASSWORD;
  if (!appPassword) {
    throw new Error("APP_PASSWORD is not configured");
  }
  return password === appPassword;
}

export { COOKIE_NAME, MAX_AGE };
