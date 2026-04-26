import { createEnv } from "@t3-oss/env-nextjs"
import z from "zod"

export const env = createEnv({
  server: {
    // Direct DATABASE_URL — used on Vercel, Supabase, Neon, Render, etc.
    DATABASE_URL: z.string().optional(),
    // Individual DB parts — used with local Docker Compose. Ignored when DATABASE_URL is set.
    DB_PASSWORD: z.string().optional(),
    DB_HOST: z.string().optional(),
    DB_PORT: z.string().optional(),
    DB_USER: z.string().optional(),
    DB_NAME: z.string().optional(),
    ARCJET_KEY: z.string().optional(),
    CLERK_SECRET_KEY: z.string().min(1),
    HUME_API_KEY: z.string().optional(),
    HUME_SECRET_KEY: z.string().optional(),
    GEMINI_API_KEY: z.string().optional(),
  },
  createFinalSchema: env => {
    return z.object(env).transform(val => {
      const {
        DATABASE_URL,
        DB_HOST,
        DB_NAME,
        DB_PASSWORD,
        DB_PORT,
        DB_USER,
        ...rest
      } = val
      // Prefer explicit DATABASE_URL; fall back to building from individual parts
      const resolvedUrl =
        DATABASE_URL ??
        `postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}`
      return {
        ...rest,
        DATABASE_URL: resolvedUrl,
      }
    })
  },
  emptyStringAsUndefined: true,
  experimental__runtimeEnv: process.env,
})
