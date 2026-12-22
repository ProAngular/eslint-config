import { Injectable, Injector, inject } from '@angular/core';

/** Takes a dependency through inject(). */
@Injectable({ providedIn: 'root' })
export class Loader {
  private readonly injector: Injector = inject(Injector);
}
