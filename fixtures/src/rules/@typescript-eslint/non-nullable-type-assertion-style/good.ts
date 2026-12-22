/** Must not be told to write `name!`, which is forbidden. */
export function read(name: string | undefined): string {
  return name ?? '';
}
