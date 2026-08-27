import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TemaService {
  private modoOscuroSignal = signal<boolean>(false);
  modoOscuro = this.modoOscuroSignal.asReadonly();

  claseTema = computed(() => {
    if (this.modoOscuroSignal() === true) {
      return 'dark';
    } else {
      return 'light';
    }
  });

  toggleTema() {
    this.modoOscuroSignal.update((valorActual) => !valorActual);
  }
}
