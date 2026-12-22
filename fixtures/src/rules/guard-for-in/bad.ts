/** Reads inherited keys too. */
export function print(record: Record<string, number>): void {
  for (const key in record) {
    console.warn(key);
  }
}
