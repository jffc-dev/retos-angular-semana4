import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Reto01Contador } from './features/reto-01-contador/reto-01-contador';
import { Reto02Tema } from './features/reto-02-tema/reto-02-tema';
import { NotFound } from './features/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },

  { path: 'reto-01', component: Reto01Contador },
  // Ruta con parametro: el valor viaja en la url, /reto-01/100
  { path: 'reto-01/:valor', component: Reto01Contador },

  { path: 'reto-02', component: Reto02Tema },

  // Lazy loading: estos dos se descargan recien cuando entras
  {
    path: 'reto-03',
    loadComponent: () =>
      import('./features/reto-03-notificaciones/reto-03-notificaciones').then(
        (m) => m.Reto03Notificaciones,
      ),
  },
  {
    path: 'reto-04',
    loadComponent: () =>
      import('./features/reto-04-productos/reto-04-productos').then((m) => m.Reto04Productos),
  },

  // Ruta comodin: cualquier direccion que no exista cae aqui
  { path: '**', component: NotFound },
];
