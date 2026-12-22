enum ThemeEnum {
  DARK = 'dark',
  LIGHT = 'light',
}

/** Handles every member. */
export function label(theme: ThemeEnum): string {
  switch (theme) {
    case ThemeEnum.DARK:
      return 'Dark';
    case ThemeEnum.LIGHT:
      return 'Light';
  }
}
