import { z } from 'zod'

/**
 * The only place that reads import.meta.env. Every other file imports `env` from here.
 * Variables are validated once at startup, so a bad value fails loudly instead of
 * surfacing later as a broken link.
 */
const optionalUrl = z.string().trim().url().or(z.literal('')).default('')

const schema = z.object({
  VITE_APP_NAME: z.string().trim().min(1).default('Avyra Beauty'),
  VITE_APP_URL: optionalUrl,
  VITE_API_BASE_URL: optionalUrl,
  VITE_API_TIMEOUT_MS: z.coerce.number().int().positive().default(10000),
  VITE_CDN_URL: optionalUrl,
  VITE_GA_ID: z.string().trim().default(''),
  VITE_SOCIAL_INSTAGRAM: optionalUrl,
  VITE_SOCIAL_TIKTOK: optionalUrl,
  VITE_SOCIAL_PINTEREST: optionalUrl,
  VITE_SOCIAL_YOUTUBE: optionalUrl,
})

const parsed = schema.safeParse(import.meta.env)

if (!parsed.success) {
  const problems = parsed.error.issues
    .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
    .join('\n')
  throw new Error(`Invalid environment variables. Check your .env file.\n${problems}`)
}

const raw = parsed.data

export const env = {
  APP_NAME: raw.VITE_APP_NAME,
  APP_URL: raw.VITE_APP_URL.replace(/\/$/, ''),
  API_BASE_URL: raw.VITE_API_BASE_URL.replace(/\/$/, ''),
  API_TIMEOUT_MS: raw.VITE_API_TIMEOUT_MS,
  CDN_URL: raw.VITE_CDN_URL.replace(/\/$/, ''),
  GA_ID: raw.VITE_GA_ID,
  SOCIAL_INSTAGRAM: raw.VITE_SOCIAL_INSTAGRAM,
  SOCIAL_TIKTOK: raw.VITE_SOCIAL_TIKTOK,
  SOCIAL_PINTEREST: raw.VITE_SOCIAL_PINTEREST,
  SOCIAL_YOUTUBE: raw.VITE_SOCIAL_YOUTUBE,
} as const
