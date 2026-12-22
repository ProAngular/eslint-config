/** Accepts anything, and still has to narrow it before use. */
export function print(value: unknown): void {
  console.warn(value);
}
