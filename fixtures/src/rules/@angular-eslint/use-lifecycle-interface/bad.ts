import { Component } from '@angular/core';

/** Has the hook without its interface. */
@Component({ selector: 'demo-app-card', template: '' })
export class Card {
  public ngOnInit(): void {
    console.warn('ready');
  }
}
