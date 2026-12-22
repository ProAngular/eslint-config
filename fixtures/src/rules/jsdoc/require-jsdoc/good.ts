import {
  Component,
  type InputSignal,
  type ModelSignal,
  type OutputEmitterRef,
  input,
  model,
  output,
} from '@angular/core';

/** A card the reader can open. */
@Component({ selector: 'demo-app-card', template: '' })
export class Card {
  private readonly clicks: number = 0;

  /** Two-way, so a parent can close every card at once. */
  public readonly expanded: ModelSignal<boolean> = model(false);
  /** Read by screen readers when the card has no heading. */
  public readonly label: InputSignal<string> = input.required<string>();
  /** Fires after the closing animation, not on the click. */
  public readonly removed: OutputEmitterRef<void> = output();

  public total(): number {
    return this.clicks;
  }
}

function helper(): void {
  console.warn('Not exported, so it needs no JSDoc.');
}

helper();
