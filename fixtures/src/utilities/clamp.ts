/** Keeps a percentage in range. */
export function clamp(value: number): number {
  return Math.min(Math.max(value, 0), 100);
}
