import { Component, type OutputEmitterRef, output } from '@angular/core';

/** Has an undocumented output. */
@Component({ selector: 'demo-app-card', template: '' })
export class Card {
  public readonly removed: OutputEmitterRef<void> = output();
}
