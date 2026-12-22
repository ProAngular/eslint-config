/** Has its field before the constructor. */
export class Counter {
  private readonly count: number = 0;

  public constructor() {
    console.warn(this.count);
  }
}
