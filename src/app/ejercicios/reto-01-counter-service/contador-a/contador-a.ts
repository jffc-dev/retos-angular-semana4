import { Component, signal, inject } from '@angular/core';
import { CounterService } from '../../../services/counter-service';

@Component({
  selector: 'app-contador-a',
  imports: [],
  templateUrl: './contador-a.html',
})
export class ContadorAComponent {
  public contadorService = inject(CounterService);
}
