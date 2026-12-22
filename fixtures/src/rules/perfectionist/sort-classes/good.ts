import {
  Component,
  Injector,
  type InputSignal,
  type Signal,
  computed,
  inject,
  input,
} from '@angular/core';

/** Has one member of every group, each group in order. */
@Component({ selector: 'demo-app-card', template: '' })
export class Card {
  public constructor() {
    Card.created += 1;
  }

  private static created: number = 0;
  public static readonly limit: number = 10;

  private readonly injector: Injector = inject(Injector);
  private readonly retries: number = 3;

  /** Shown above the card. */
  public readonly heading: InputSignal<string> = input('');
  /** Read aloud in place of the heading. */
  public readonly label: InputSignal<string> = input('');

  // Alphabetical order would put this first, but it reads the two above.
  protected readonly text: Signal<string> = computed(
    (): string => this.label() || this.heading(),
  );
  protected readonly aria: Signal<string> = computed((): string => this.text());

  public static reset(): void {
    Card.created = 0;
  }

  public get count(): number {
    return this.retries;
  }

  public open(): void {
    this.log();
  }

  protected close(): void {
    this.log();
  }

  private log(): void {
    console.warn(this.injector);
  }
}
