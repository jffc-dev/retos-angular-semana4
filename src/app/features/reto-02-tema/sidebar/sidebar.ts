import { Component, inject } from '@angular/core';
import { TemaService } from '../../../services/tema-service';

@Component({
  selector: 'app-tema-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
})
export class SidebarTema {
  temaService = inject(TemaService);
}
