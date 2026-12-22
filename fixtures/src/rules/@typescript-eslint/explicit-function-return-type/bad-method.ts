/** Leaves a private method to inference. */
export class Counter {
  public read(): number {
    return this.next();
  }

  private next() {
    return 1;
  }
}
