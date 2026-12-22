import { ThemeEnum } from 'shared/enums';

/** Uses another shared folder through its alias. */
export function label(theme: ThemeEnum): string {
  return theme === ThemeEnum.DARK ? 'Dark' : 'Light';
}
