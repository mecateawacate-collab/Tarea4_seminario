import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})

export class Navbar {

  busqueda: string = '';

  @Output()
  buscar = new EventEmitter<string>();

  buscarProductos() {

    this.buscar.emit(this.busqueda);

  }

}