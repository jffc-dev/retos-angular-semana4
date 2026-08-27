import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
})
export class Home {
  private router = inject(Router);

  // Navegacion programatica: no usamos routerLink, navegamos desde el codigo.
  redireccionar(ruta: string) {
    this.router.navigate([ruta]);
  }
}
