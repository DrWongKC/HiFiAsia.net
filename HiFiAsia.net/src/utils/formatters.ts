const UTC_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
})

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/**
 * Formats an ISO calendar date (`YYYY-MM-DD`) in UTC to avoid local timezone day-shifts.
 */
export function formatPublishDate(isoDate: string): string {
  if (!ISO_DATE_PATTERN.test(isoDate)) {
    return isoDate
  }

  const parsed = new Date(`${isoDate}T00:00:00.000Z`)
  if (Number.isNaN(parsed.getTime())) {
    return isoDate
  }

  return UTC_DATE_FORMATTER.format(parsed)
}

/**
 * Formats estimated reading time in whole minutes.
 */
export function formatReadingTime(minutes: number): string {
  const safeMinutes = Math.max(1, Math.round(minutes))
  return `${String(safeMinutes)} min read`
}

const ARTICLE_QUERY_PARAM = 'article'

/**
 * Extracts and normalizes the `?article=<slug>` query parameter from a URL search string.
 */
export function parseArticleSlugFromSearch(search: string): string | null {
  const params = new URLSearchParams(search)
  const rawSlug = params.get(ARTICLE_QUERY_PARAM)?.trim()
  return rawSlug && rawSlug.length > 0 ? rawSlug : null
}

/**
 * Builds a relative URL preserving the current pathname and updating the `article` query parameter.
 */
export function buildArticleSearchUrl(pathname: string, slug: string | null): string {
  const cleanPath = pathname.length > 0 ? pathname : '/'
  if (!slug) {
    return cleanPath
  }

  const params = new URLSearchParams()
  params.set(ARTICLE_QUERY_PARAM, slug)
  return `${cleanPath}?${params.toString()}`
}
