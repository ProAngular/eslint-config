/** Goes through unknown to force a type. */
export function read(value: number): string {
  return value as unknown as string;
}
