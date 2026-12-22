import { Component, type ModelSignal, model } from '@angular/core';

/** Has an undocumented model. */
@Component({ selector: 'demo-app-card', template: '' })
export class Card {
  public readonly expanded: ModelSignal<boolean> = model(false);
}
