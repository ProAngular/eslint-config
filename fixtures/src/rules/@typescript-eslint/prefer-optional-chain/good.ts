/** Lets the optional chain do the checking. */
export function read(user: { name?: { first: string } }): string | undefined {
  return user.name?.first;
}
