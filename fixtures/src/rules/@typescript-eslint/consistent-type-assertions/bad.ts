interface User {
  name: string;
}

/** Asserts an object literal, which hides a missing property. */
export const USER: User = { name: 'Ada' } as User;
