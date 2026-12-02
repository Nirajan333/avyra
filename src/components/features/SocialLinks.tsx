import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup'
import { site } from '@/config/site'
import { handleFromUrl } from '@/utils/format'

/**
 * Large, tappable rows linking to each configured social profile. Platforms with an empty
 * URL in .env are hidden. Links open in a new tab.
 */
export function SocialLinks({ opensInNewTab }: { opensInNewTab: string }) {
  return (
    <StaggerGroup stagger={0.07} className="border-t border-ink/20">
      {site.socials.map((social) => (
        <StaggerItem key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-6 border-b border-ink/20 py-7 transition-colors duration-500 hover:bg-blush focus-visible:bg-blush md:px-4 md:py-10 md:hover:px-8"
          >
            <span>
              <span className="block font-display text-display-md">{social.label}</span>
              <span className="mt-1 block text-taupe">{handleFromUrl(social.href)}</span>
            </span>
            <span className="sr-only">{opensInNewTab}</span>
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-8 shrink-0 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1 md:size-10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </StaggerItem>
      ))}
    </StaggerGroup>
  )
}
