import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import type { Role } from "@prisma/client";
import { prisma } from "./db";
import { logActivity } from "./activity";

const COOKIE_NAME = "asif_admin_session";
const SESSION_DAYS = 7;

export type SessionUser = {
  id: string;
  name: string;
  username: string;
  role: Role;
};

function getSecret() {
  const secret =
    process.env.AUTH_SECRET ||
    (process.env.NODE_ENV !== "production"
      ? "asif-ladies-tailors-dev-secret-change-me"
      : undefined);
  if (!secret) {
    throw new Error("AUTH_SECRET is not set");
  }
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(user: SessionUser) {
  return new SignJWT({
    sub: user.id,
    name: user.name,
    username: user.username,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(getSecret());
}

export async function verifySessionToken(
  token: string,
): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    if (!payload.sub || typeof payload.username !== "string") return null;
    return {
      id: payload.sub,
      name: String(payload.name ?? ""),
      username: payload.username,
      role: payload.role as Role,
    };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function requireSession(): Promise<SessionUser> {
  const session = await getSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}

export async function loginWithPassword(
  username: string,
  password: string,
  ipAddress?: string | null,
): Promise<{ ok: true; user: SessionUser } | { ok: false; error: string }> {
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user || user.status !== "ACTIVE") {
    return { ok: false, error: "Invalid username or password" };
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return { ok: false, error: "Invalid username or password" };
  }

  const sessionUser: SessionUser = {
    id: user.id,
    name: user.name,
    username: user.username,
    role: user.role,
  };

  const token = await createSessionToken(sessionUser);
  const jar = await cookies();
  jar.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });

  await logActivity({
    userId: user.id,
    module: "authentication",
    action: "Login",
    description: `User ${user.username} signed in`,
    ipAddress,
  });

  return { ok: true, user: sessionUser };
}

export async function logout(ipAddress?: string | null) {
  const session = await getSession();
  const jar = await cookies();
  jar.delete(COOKIE_NAME);

  if (session) {
    await logActivity({
      userId: session.id,
      module: "authentication",
      action: "Logout",
      description: `User ${session.username} signed out`,
      ipAddress,
    });
  }
}

export { COOKIE_NAME };
