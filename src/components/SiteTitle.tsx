import { AppLink } from './AppLink'

/** The project's name, as the author wants it in the header (Phase 31). */
export const SITE_FULL_NAME =
  'Proyecto Facilitar el Software Libre en el Ecuador'
export const SITE_INITIALS = 'PFSLE'

/**
 * The site's name in the header. On a phone only the initials (`PFSLE`); from 40 rem the full name,
 * left-aligned on two lines and a little smaller, so the header keeps the height it had. The link goes
 * to the deployment root — the site's portada, as the author asked — in both languages.
 */
export function SiteTitle({ base }: { base: string }) {
  return (
    <div className="site-title">
      <AppLink
        href={base}
        aria-label={`${SITE_INITIALS} — ${SITE_FULL_NAME}`}
        title={SITE_FULL_NAME}
      >
        <span className="site-title-full">
          Proyecto Facilitar el Software
          <br /> Libre en el Ecuador
        </span>
        <span className="site-title-short" aria-hidden="true">
          PFSLE
        </span>
      </AppLink>
    </div>
  )
}
