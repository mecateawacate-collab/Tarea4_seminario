import { Component, Input } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  marca: string;
  precio: number;
  categoria: string;
  imagen: string;
}

@Component({
  selector: 'app-productos',
  standalone: true,
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})

export class Productos {

  @Input()
  busqueda: string = '';

  productos: Producto[] = [

    {
      id: 0,
      nombre: 'Camaron',
      marca: 'Cucaracha de mar',
      precio: 999999999999,
      categoria: 'Uniqlo',
      imagen: '/productos/camaron.png'
    },
    {
      id: 1,
      nombre: 'Shirt Soft Cotton',
      marca: 'Uniqlo',
      precio: 40,
      categoria: 'ropa',
      imagen: '/productos/modelo1.png'
    },
    {
      id: 2,
      nombre: 'Zip Up Neck Shirt',
      marca: 'Uniqlo',
      precio: 55,
      categoria: 'ropa',
      imagen: '/productos/modelo2.png'
    },
    {
      id: 3,
      nombre: 'Classic Long Sleeve',
      marca: 'Nike',
      precio: 65,
      categoria: 'ropa',
      imagen: '/productos/modelo3.png'
    },
    {
      id: 4,
      nombre: 'Classic Gray Hoodie',
      marca: 'Puma',
      precio: 80,
      categoria: 'ropa',
      imagen: '/productos/modelo4.png'
    },
    {
      id: 5,
      nombre: 'Modern Black Jacket',
      marca: 'Adidas',
      precio: 95,
      categoria: 'ropa',
      imagen: '/productos/modelo5.png'
    },
    {
      id: 6,
      nombre: 'Casual White Shirt',
      marca: 'Nike',
      precio: 38,
      categoria: 'ropa',
      imagen: '/productos/modelo6.png'
    },
    {
      id: 7,
      nombre: 'Urban Oversize Hoodie',
      marca: 'Puma',
      precio: 70,
      categoria: 'ropa',
      imagen: '/productos/modelo7.png'
    },
    {
      id: 8,
      nombre: 'Square Blue Shirt',
      marca: 'Puma',
      precio: 70,
      categoria: 'ropa',
      imagen: '/productos/modelo8.png'
    },
    {
      id: 9,
      nombre: 'Blue Legs Jeans',
      marca: 'Puma',
      precio: 70,
      categoria: 'ropa',
      imagen: '/productos/modelo9.png'
    },
    {
      id: 10,
      nombre: 'Red Pants Verane',
      marca: 'Puma',
      precio: 70,
      categoria: 'ropa',
      imagen: '/productos/modelo10.png'
    },
    {
      id: 11,
      nombre: 'Repite eso brooo',
      marca: 'Nike',
      precio: 100000000000,
      categoria: 'ropa',
      imagen: '/productos/ganzo.png'
    }
    

  ];

  get productosFiltrados() {
    return this.productos.filter(producto =>

      producto.nombre
        .toLowerCase()
        .includes(this.busqueda.toLowerCase())
      ||
      producto.marca
        .toLowerCase()
        .includes(this.busqueda.toLowerCase())

    );

  }

}