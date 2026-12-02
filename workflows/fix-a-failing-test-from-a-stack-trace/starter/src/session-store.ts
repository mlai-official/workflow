type Session = { userId: string; expiresAt: number };

export class SessionStore {
  private sessions = new Map<string, Session>();

  create(userId: string, ttlSeconds = 3600): string {
    const token = crypto.randomUUID();
    this.sessions.set(token, {
      userId,
      expiresAt: Math.floor(Date.now() / 1000) + ttlSeconds,
    });
    return token;
  }

  get(token: string): Session | null {
    const session = this.sessions.get(token);
    if (!session) return null;
    if (this.isExpired(session)) {
      this.sessions.delete(token);
      return null;
    }
    return session;
  }

  private isExpired(session: Session): boolean {
    return session.expiresAt <= Date.now();
  }
}
