enum ThemeEnum {
  DARK = 'dark',
}

/** Compares an enum to a plain string. */
export function isDark(theme: ThemeEnum): boolean {
  return theme === 'dark';
}
