import { Component, inject } from '@angular/core';
import { TemaService } from '../../../services/tema-service';

@Component({
  selector: 'app-tema-footer',
  imports: [],
  templateUrl: './footer.html',
})
export class FooterTema {
  temaService = inject(TemaService);
}
