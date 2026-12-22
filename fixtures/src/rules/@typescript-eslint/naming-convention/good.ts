/** Has no prefix, and a name that starts with a real I. */
export interface Invoice {
  total: number;
}

/** Names its members in UPPER_CASE. */
export enum ScreenSizeEnum {
  EXTRA_LARGE = 'extra-large',
  MOBILE = 'mobile',
}

/** Is named in camelCase. */
export function readTotal(invoice: Invoice): number {
  return invoice.total;
}
