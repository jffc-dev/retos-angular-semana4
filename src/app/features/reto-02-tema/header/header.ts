import { Component, inject } from '@angular/core';
import { TemaService } from '../../../services/tema-service';

@Component({
  selector: 'app-tema-header',
  imports: [],
  templateUrl: './header.html',
})
export class HeaderTema {
  temaService = inject(TemaService);
}
