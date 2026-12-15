import { createHmac } from "node:crypto";
import { config } from "./config";

const sessions = new Map<string, string>(); // session id -> user

export function createSession(user: string): string {
  const id = Math.random().toString(36).slice(2);
  sessions.set(id, user);
  return `${id}.${sign(id)}`;
}

export function userFromCookie(cookie: string | undefined): string | undefined {
  if (!cookie) return undefined;
  const [id, signature] = cookie.split(".");
  if (signature !== sign(id)) return undefined;
  return sessions.get(id);
}

function sign(value: string): string {
  return createHmac("sha256", config.sessionSecret).update(value).digest("hex");
}
