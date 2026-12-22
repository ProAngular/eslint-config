import { Component, ViewEncapsulation } from '@angular/core';

/** Keeps its styles inside a shadow root. */
@Component({
  encapsulation: ViewEncapsulation.ShadowDom,
  selector: 'demo-app-card',
  template: '',
})
export class Card {}
