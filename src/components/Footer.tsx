import type { ReactNode } from 'react'
import { AppLink } from './AppLink'
import { useLanguage, useText } from '../i18n/context'
import { languageHomePath, languagePrivacyPath } from '../i18n/language'
import { openConsent } from '../core/consent/consent'

/**
 * The footer of every page (Phase 29): the author's social networks, contact and repository as icon
 * links. The name appears on hover (`title`) and for assistive technology (`aria-label`); the social
 * links open in a new tab. No dependency and no icon font: the icons are our own SVG (ADR 0010's rule
 * is about document markup, not about our components) and take their colour from the theme.
 */

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      width="24"
      height="24"
    >
      {children}
    </svg>
  )
}

const XIcon = () => (
  <Icon>
    <path
      fill="currentColor"
      d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.5h2L6.5 3.2H4.3l13.3 17.5Z"
    />
  </Icon>
)

const FacebookIcon = () => (
  <Icon>
    <path
      fill="currentColor"
      d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.2h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12Z"
    />
  </Icon>
)

const InstagramIcon = () => (
  <Icon>
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
    </g>
    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
  </Icon>
)

const YoutubeIcon = () => (
  <Icon>
    <rect
      x="2"
      y="5"
      width="20"
      height="14"
      rx="4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path fill="currentColor" d="M10 9.3v5.4l4.6-2.7L10 9.3Z" />
  </Icon>
)

const MailIcon = () => (
  <Icon>
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </g>
  </Icon>
)

const GithubIcon = () => (
  <Icon>
    <path
      fill="currentColor"
      d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"
    />
  </Icon>
)

const GlobeIcon = () => (
  <Icon>
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.8 2.6 2.8 15.4 0 18M12 3c-2.8 2.6-2.8 15.4 0 18" />
    </g>
  </Icon>
)

/** The social networks and repository: plain external links, opening in a new tab. */
const OUTSIDE = [
  { label: 'X (Twitter)', href: 'https://x.com/wachin_id', icon: <XIcon /> },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/wachin.id',
    icon: <FacebookIcon />,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/washington_indacochea/',
    icon: <InstagramIcon />,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@WashingtonIndacocheaDeldago',
    icon: <YoutubeIcon />,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/wachin/MDHoriZon',
    icon: <GithubIcon />,
  },
]

const EMAIL = 'linuxfrontier@proton.me'

export function Footer({ base }: { base: string }) {
  const language = useLanguage()
  const t = useText()

  return (
    <footer className="site-footer">
      <nav aria-label={t('socialLabel')}>
        <ul className="footer-links">
          {OUTSIDE.map((item) => (
            <li key={item.label}>
              <a
                className="footer-link"
                href={item.href}
                title={item.label}
                aria-label={item.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.icon}
              </a>
            </li>
          ))}
          <li>
            <a
              className="footer-link"
              href={`mailto:${EMAIL}`}
              title={`${t('email')}: ${EMAIL}`}
              aria-label={`${t('email')}: ${EMAIL}`}
            >
              <MailIcon />
            </a>
          </li>
          <li>
            <AppLink
              className="footer-link"
              href={languageHomePath(language, base)}
              title={t('website')}
              aria-label={t('website')}
            >
              <GlobeIcon />
            </AppLink>
          </li>
        </ul>
      </nav>
      <p className="footer-legal">
        {t('footerCopyright')} |{' '}
        <AppLink href={languagePrivacyPath(language, base)}>
          {t('privacyLink')}
        </AppLink>{' '}
        |{' '}
        <button
          type="button"
          className="footer-legal-button"
          onClick={openConsent}
        >
          {t('cookieSettings')}
        </button>
      </p>
    </footer>
  )
}
