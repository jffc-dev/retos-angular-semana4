import { Component, inject } from '@angular/core';
import { ContadorService } from '../../../services/contador-service';

@Component({
  selector: 'app-contador-a',
  imports: [],
  templateUrl: './contador-a.html',
})
export class ContadorA {
  contadorService = inject(ContadorService);
}
