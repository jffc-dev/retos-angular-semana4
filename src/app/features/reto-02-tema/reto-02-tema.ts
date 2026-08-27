import { Component, inject } from '@angular/core';
import { HeaderTema } from './header/header';
import { SidebarTema } from './sidebar/sidebar';
import { FooterTema } from './footer/footer';
import { TemaService } from '../../services/tema-service';

@Component({
  selector: 'app-reto-02-tema',
  imports: [HeaderTema, SidebarTema, FooterTema],
  templateUrl: './reto-02-tema.html',
})
export class Reto02Tema {
  temaService = inject(TemaService);
}
