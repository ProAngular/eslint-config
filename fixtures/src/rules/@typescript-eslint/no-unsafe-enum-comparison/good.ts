enum ThemeEnum {
  DARK = 'dark',
  LIGHT = 'light',
}

/** Compares an enum to one of its members. */
export function isDark(theme: ThemeEnum): boolean {
  return theme === ThemeEnum.DARK;
}
