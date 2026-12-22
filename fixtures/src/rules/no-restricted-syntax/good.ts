import { Component } from '@angular/core';

enum ThemeEnum {
  DARK = 'dark',
  LIGHT = 'light',
}

/** Exposes an enum to its template, the one field without an annotation. */
@Component({ selector: 'demo-app-theme', template: '{{ ThemeEnum.DARK }}' })
export class Theme {
  protected readonly ThemeEnum = ThemeEnum;
}

/** Annotates parameters of every shape, and every variable but the loop's. */
export function print(
  values: string[],
  { prefix }: { prefix: string },
  suffix: string = '',
  ...rest: string[]
): void {
  for (const value of [...values, ...rest]) {
    const line: string = prefix + value + suffix;
    console.warn(line);
  }
}
