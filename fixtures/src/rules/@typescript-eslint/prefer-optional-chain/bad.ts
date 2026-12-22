/** Checks each step by hand. */
export function read(user: { name?: { first: string } }): string | undefined {
  return user.name && user.name.first;
}
