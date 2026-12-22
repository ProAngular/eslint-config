/** Breaks before the index, which is how Prettier formats a chain this long. */
export function readLine(text: string, position: number): string | undefined {
  return text
    .trim()
    .split('\n')
    .map((line: string): string => line.trim())
    [position]?.toLowerCase();
}
