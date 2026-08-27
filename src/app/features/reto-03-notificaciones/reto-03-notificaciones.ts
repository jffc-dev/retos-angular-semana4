import { Component, inject } from '@angular/core';
import { ToastContainer } from './toast-container/toast-container';
import { NotificacionService } from '../../services/notificacion-service';

@Component({
  selector: 'app-reto-03-notificaciones',
  imports: [ToastContainer],
  templateUrl: './reto-03-notificaciones.html',
})
export class Reto03Notificaciones {
  notificacionService = inject(NotificacionService);
}
