/** Is a declaration, and keeps arrow functions for callbacks. */
export function double(values: number[]): number[] {
  return values.map((value: number): number => value * 2);
}
