import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ContadorA } from './contador-a/contador-a';
import { ContadorB } from './contador-b/contador-b';

@Component({
  selector: 'app-reto-01-contador',
  imports: [ContadorA, ContadorB],
  templateUrl: './reto-01-contador.html',
})
export class Reto01Contador {
  private route = inject(ActivatedRoute);

  // Parametro que viene en la url: /reto-01/100
  valorDeLaRuta = '';

  constructor() {
    this.route.paramMap.subscribe((parametros) => {
      this.valorDeLaRuta = parametros.get('valor') ?? '';
    });
  }
}
