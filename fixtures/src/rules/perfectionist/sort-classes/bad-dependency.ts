/** Reads a field before it is initialized. */
export class Counter {
  public readonly all: number = this.total;
  public readonly total: number = 1;
}
