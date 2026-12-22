import { Component, type InputSignal, input } from '@angular/core';

/** Has an undocumented required input. */
@Component({ selector: 'demo-app-card', template: '' })
export class Card {
  public readonly label: InputSignal<string> = input.required<string>();
}
