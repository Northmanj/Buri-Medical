import { NextResponse } from "next/server";
import crypto from "node:crypto";

const ADMIN_COOKIE = "buri.admin";

function signToken(secret: string) {
  const nonce = crypto.randomBytes(16).toString("hex");
  const h = crypto.createHmac("sha256", secret).update(nonce).digest("hex");
  // not a JWT; just a tamper-evident session token
  return `${nonce}.${h}`;
}

function timingSafeEqual(a: string, b: string) {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as null | { password?: string };
  const password = (body?.password ?? "").toString();
  const expected = process.env.ADMIN_PASSWORD ?? "";

  if (!expected || !timingSafeEqual(password, expected)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const secret = process.env.ADMIN_SESSION_SECRET ?? expected;
  const token = signToken(secret);

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
  return res;
}

