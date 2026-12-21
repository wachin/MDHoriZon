import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { navigate } from './router'

export type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  children: ReactNode
}

/**
 * A link inside the application: a real `<a href>`, so opening it in a new tab, copying its address
 * or following it from a search engine all work — and a plain click is handled without a reload.
 *
 * A click that is not a plain left click (a new tab, a modified click) is deliberately left to the
 * browser; intercepting those is how a links-only navigation starts breaking the browser's own ones.
 */
export function AppLink({ href, onClick, children, ...rest }: AppLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(event)

    if (event.defaultPrevented) return
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    event.preventDefault()
    navigate(href)
  }

  return (
    <a href={href} {...rest} onClick={handleClick}>
      {children}
    </a>
  )
}
