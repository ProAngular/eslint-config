import { Injectable, Injector } from '@angular/core';

/** Takes a dependency through the constructor. */
@Injectable({ providedIn: 'root' })
export class Loader {
  public constructor(private readonly injector: Injector) {}
}
