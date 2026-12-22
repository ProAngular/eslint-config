/** Skips inherited keys. */
export function print(record: Record<string, number>): void {
  for (const key in record) {
    if (Object.hasOwn(record, key)) {
      console.warn(key);
    }
  }
}
