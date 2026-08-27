import { Injectable, signal } from '@angular/core';
import { INotificacion, TipoNotificacion } from '../interfaces/notificacion.interface';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notificacionesSignal = signal<INotificacion[]>([]);
  public notificaciones = this.notificacionesSignal.asReadonly();

  show(mensaje: string, tipo: TipoNotificacion): void {
    this.notificacionesSignal.update((actuales) => [
      ...actuales,
      { id: Date.now(), mensaje, tipo },
    ]);
  }

  dismiss(id: number): void {
    this.notificacionesSignal.update((actuales) =>
      actuales.filter((notificacion) => notificacion.id !== id),
    );
  }
}