import { Link } from 'react-router-dom'
import { Wordmark } from '@/components/layout/Wordmark'
import { Container } from '@/components/ui/Container'
import { TextLink } from '@/components/ui/TextLink'
import { site } from '@/config/site'
import { footerContent, footerNav } from '@/content/nav'

export function Footer() {
  return (
    <footer className="mt-10 border-t border-ink/15 bg-blush">
      <Container className="grid gap-14 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <Wordmark className="text-5xl" />
          <p className="mt-4 max-w-xs text-lg text-taupe">{site.tagline}</p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-4 md:col-start-6">
          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="font-medium">{group.title}</h2>
              <ul className="mt-4 space-y-3 text-taupe">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition-colors hover:text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {site.socials.length > 0 ? (
          <div className="md:col-span-3 md:col-start-10">
            <h2 className="font-medium">{footerContent.socialsTitle}</h2>
            <ul className="mt-4 space-y-3 text-taupe">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <TextLink href={social.href}>{social.label}</TextLink>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>

      <Container className="flex flex-col gap-2 border-t border-ink/15 py-6 text-sm text-taupe md:flex-row md:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. {footerContent.legal}
        </p>
        <p>{footerContent.note}</p>
      </Container>
    </footer>
  )
}
