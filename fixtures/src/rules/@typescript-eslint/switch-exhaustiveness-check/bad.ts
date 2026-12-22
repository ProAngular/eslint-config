enum ThemeEnum {
  DARK = 'dark',
  LIGHT = 'light',
}

/** Misses a member. */
export function label(theme: ThemeEnum): string {
  switch (theme) {
    case ThemeEnum.DARK:
      return 'Dark';
  }
  return '';
}
