import { Component, signal,inject } from '@angular/core';
import { CounterService } from '../../../services/counter-service';
@Component({
  selector: 'app-contador-b',
  imports: [],
  templateUrl: './contador-b.html',
})
export class ContadorBComponent {
  public contadorService = inject(CounterService);
}
