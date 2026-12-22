import { Component } from '@angular/core';

import { FAQ_URL } from 'src/app/routing/page-urls';

/**
 * Answers the questions support gets most. It imports the URL list and not the
 * routing barrel, because the barrel leads back here through the route.
 */
@Component({
  selector: 'demo-app-faq-page',
  template: '<a [href]="url">FAQ</a>',
})
export class FaqPage {
  protected readonly url: string = FAQ_URL;
}
