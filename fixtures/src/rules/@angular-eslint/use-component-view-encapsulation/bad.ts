import { Component, ViewEncapsulation } from '@angular/core';

/** Leaks its styles into the page. */
@Component({
  encapsulation: ViewEncapsulation.None,
  selector: 'demo-app-card',
  template: '',
})
export class Card {}
