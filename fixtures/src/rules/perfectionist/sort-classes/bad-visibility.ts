/** Has a public field before a private one. */
export class Counter {
  public readonly count: number = 0;
  private readonly total: number = 1;

  public read(): number {
    return this.total;
  }
}
