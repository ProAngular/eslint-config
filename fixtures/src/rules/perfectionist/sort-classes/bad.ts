/** Has its public method before its field. */
export class Counter {
  public read(): number {
    return this.count;
  }

  private readonly count: number = 0;
}
