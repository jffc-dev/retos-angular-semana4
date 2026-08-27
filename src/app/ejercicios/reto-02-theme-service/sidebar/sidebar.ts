import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../services/theme-service';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
})
export class SidebarComponent {
  public themeService = inject(ThemeService);
}
