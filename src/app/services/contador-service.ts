import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ContadorService {
  private contadorSignal = signal(0);
  contador = this.contadorSignal.asReadonly();

  incrementar() {
    this.contadorSignal.update((valorActual) => valorActual + 1);
  }

  reducir() {
    this.contadorSignal.update((valorActual) => valorActual - 1);
  }

  reset() {
    this.contadorSignal.set(0);
  }
}
