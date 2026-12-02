import { env } from '@/config/env'

interface SocialLink {
  label: string
  href: string
}

const socials: SocialLink[] = [
  { label: 'Instagram', href: env.SOCIAL_INSTAGRAM },
  { label: 'TikTok', href: env.SOCIAL_TIKTOK },
  { label: 'Pinterest', href: env.SOCIAL_PINTEREST },
  { label: 'YouTube', href: env.SOCIAL_YOUTUBE },
]

/** Site-wide facts. Anything that changes per environment comes from `env`. */
export const site = {
  name: env.APP_NAME,
  tagline: 'Beauty, wherever you are.',
  url: env.APP_URL,
  /** Only links that are set in .env are shown. */
  socials: socials.filter((social) => social.href !== ''),
} as const
