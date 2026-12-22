import { ThemeEnum } from 'shared/enums';

import { clamp } from 'src/utilities/clamp';

/** Uses its own `src/` alias, which has a namesake in the app. */
export function handle(): void {
  console.warn(clamp(10), ThemeEnum.DARK);
}
