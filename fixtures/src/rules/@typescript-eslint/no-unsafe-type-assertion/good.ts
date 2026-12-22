/** Checks the type first. */
export function read(value: unknown): string {
  return typeof value === 'string' ? value : '';
}
