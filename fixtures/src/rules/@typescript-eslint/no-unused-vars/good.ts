/** Marks the argument it does not use. */
export function noop(_value: number): void {
  console.warn('called');
}
