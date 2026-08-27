import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private modoOscuroSignal = signal<boolean>(false);
  public modoOscuro = this.modoOscuroSignal.asReadonly();

  public claseTema = computed(() =>
    this.modoOscuroSignal() ? 'dark' : 'light',
  );

  public toggleTema(): void {
    this.modoOscuroSignal.update((valor) => !valor);
  }
}