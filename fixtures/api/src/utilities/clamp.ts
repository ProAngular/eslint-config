/** Keeps a page size in range. */
export function clamp(value: number): number {
  return Math.min(Math.max(value, 1), 50);
}
