import { Component, type InputSignal, input } from '@angular/core';

/** Has an undocumented input. */
@Component({ selector: 'demo-app-card', template: '' })
export class Card {
  public readonly label: InputSignal<string> = input('');
}
