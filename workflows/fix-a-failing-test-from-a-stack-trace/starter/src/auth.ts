import { SessionStore } from "./session-store";

export type LoginResult = { status: number; token?: string };

const users: Record<string, string> = { "ada@acme.test": "correct-horse" };

export function login(
  store: SessionStore,
  email: string,
  password: string,
): LoginResult {
  if (!email || !password) return { status: 400 };
  if (users[email] !== password) return { status: 401 };
  const token = store.create(email);
  // Confirm the session can be read back before telling the client it worked.
  if (!store.get(token)) return { status: 401 };
  return { status: 200, token };
}
