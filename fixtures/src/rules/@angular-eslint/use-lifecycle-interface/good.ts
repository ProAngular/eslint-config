import { Component, type OnInit } from '@angular/core';

/** Declares the hook it implements. */
@Component({ selector: 'demo-app-card', template: '' })
export class Card implements OnInit {
  public ngOnInit(): void {
    console.warn('ready');
  }
}
