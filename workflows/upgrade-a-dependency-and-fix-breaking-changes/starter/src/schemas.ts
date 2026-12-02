import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string({ required_error: "email is required", invalid_type_error: "email must be text" })
    .email("email is not valid"),
  password: z.string({ required_error: "password is required" }).min(8, "password is too short"),
});

export const settingsSchema = z.object({
  theme: z.enum(["light", "dark"]),
  flags: z.record(z.boolean()),
});

export type Login = z.infer<typeof loginSchema>;

export function validateLogin(input: unknown): { ok: true; value: Login } | { ok: false; errors: string[] } {
  const parsed = loginSchema.safeParse(input);
  if (parsed.success) return { ok: true, value: parsed.data };
  return { ok: false, errors: parsed.error.errors.map((e) => e.message) };
}
