enum ThemeEnum {
  DARK = 'dark',
  LIGHT = 'light',
}

/** Hides a missing member behind a default. */
export function label(theme: ThemeEnum): string {
  switch (theme) {
    case ThemeEnum.DARK:
      return 'Dark';
    default:
      return '';
  }
}
