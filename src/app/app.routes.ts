import { Routes } from '@angular/router';
import { Filtros } from './pages/filtros/filtros';
import { Productos } from './pages/productos/productos';

export const routes: Routes = [

  // Interfaces
  { path: 'filtros', component: Filtros },
  { path: 'productos', component: Productos },

];
