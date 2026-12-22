interface User {
  name: string;
}

/** Annotates the variable instead. */
export const USER: User = { name: 'Ada' };
/** Uses `as` for the one assertion that adds safety. */
export const SIDES: readonly string[] = ['left', 'right'] as const;
