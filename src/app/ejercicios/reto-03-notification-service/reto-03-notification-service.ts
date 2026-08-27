import { Component, inject } from '@angular/core';
import { ToastContainerComponent } from './toast-container/toast-container';
import { NotificationService } from '../../services/notification-service';

@Component({
  selector: 'app-reto-03-notification-service',
  imports: [ToastContainerComponent],
  templateUrl: './reto-03-notification-service.html',
})
export class Reto03NotificationService {
  public notificationService = inject(NotificationService);
}
