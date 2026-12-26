/**
 * Joins defined class names into a single space-delimited className string.
 */
export function cn(
  ...classes: readonly (string | false | null | undefined)[]
): string {
  return classes.filter((value): value is string => Boolean(value)).join(' ')
}
