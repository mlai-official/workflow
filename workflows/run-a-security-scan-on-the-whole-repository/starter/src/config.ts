export const config = {
  port: Number(process.env.PORT ?? 3000),
  uploadDir: new URL("../uploads/", import.meta.url).pathname,
  // Used to sign session cookies.
  sessionSecret: "acme-notes-2026-prod-9f2c1d",
};
