import { Component, signal } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { Filtros } from './pages/filtros/filtros';
import { Productos } from './pages/productos/productos';

@Component({
  selector: 'app-root',

  standalone: true,

  imports: [
    Navbar,
    Filtros,
    Productos
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('shop');
}