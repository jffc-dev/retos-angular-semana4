import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CounterService {
  private contadorSignal = signal(0);
  public contador = this.contadorSignal.asReadonly();

  increment(): void {
    this.contadorSignal.update((valorActual) => valorActual + 1);
  }

  decrement(): void {
    this.contadorSignal.update((valorActual) => valorActual - 1);
  }

  reset(): void {
    this.contadorSignal.set(0);
  }
}
