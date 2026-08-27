import { Component, inject } from '@angular/core';
import { NotificationService } from '../../../services/notification-service';

@Component({
  selector: 'app-toast-container',
  imports: [],
  templateUrl: './toast-container.html',
})
export class ToastContainerComponent {
  public notificationService = inject(NotificationService);
}
