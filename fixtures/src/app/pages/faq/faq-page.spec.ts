import { describe, expect, it } from 'vitest';

import { FaqPage } from './faq-page';

describe('FaqPage', (): void => {
  it('has a name', (): void => {
    expect(FaqPage.name).toBe('FaqPage');
  });
});
