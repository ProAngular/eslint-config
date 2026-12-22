import type { Type } from '@angular/core';

/** Loads the page on its first visit. */
export const FAQ_PAGE_ROUTE: {
  loadComponent: () => Promise<Type<unknown>>;
  path: string;
} = {
  path: 'faq',
  loadComponent: async (): Promise<Type<unknown>> =>
    (await import('./faq-page')).FaqPage,
};
