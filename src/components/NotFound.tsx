import { AppLink } from './AppLink'

/** A path that names no article: say so plainly and offer the way back. */
export function NotFound({ base }: { base: string }) {
  return (
    <div className="missing">
      <h1>Page not found</h1>
      <p>There is no article at this address.</p>
      <p>
        <AppLink href={base}>Back to the index</AppLink>
      </p>
    </div>
  )
}
