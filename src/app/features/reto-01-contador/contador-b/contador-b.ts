import { Component, inject } from '@angular/core';
import { ContadorService } from '../../../services/contador-service';

@Component({
  selector: 'app-contador-b',
  imports: [],
  templateUrl: './contador-b.html',
})
export class ContadorB {
  contadorService = inject(ContadorService);
}
