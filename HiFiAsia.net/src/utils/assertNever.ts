/**
 * Compile-time exhaustiveness guard for discriminated unions.
 * Fails cleanly at runtime if an unexpected variant slips past static checks.
 */
export function assertNever(value: never, context = 'Unexpected variant'): never {
  throw new Error(`${context}: ${JSON.stringify(value)}`)
}
