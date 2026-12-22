import { FaqPage } from './faq-page';
import { describe, expect, it } from 'vitest';

describe('FaqPage', (): void => {
  it('has a name', (): void => {
    expect(FaqPage.name).toBe('FaqPage');
  });
});
