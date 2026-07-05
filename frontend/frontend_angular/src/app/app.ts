import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- Asegúrate de que esté la importación arriba
import { FormsModule } from '@angular/forms';   // <-- Asegúrate de que esté la importación arriba
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], // <--- ¡Esto es lo que activa el *ngFor y el ngModel!
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class AppComponent implements OnInit {
  title = 'Panel General Biblioteca - Frontend en Angular';

  private urlAutores = 'http://localhost:5001/api/autores';
  private urlLibros = 'http://localhost:5002/api/libros';
  private urlPrestamos = 'http://localhost:5003/api/prestamos';

  autores: any[] = [];
  libros: any[] = [];
  prestamos: any[] = [];

  formAutor = { nombre: '', apellido_paterno: '', apellido_materno: '' };
  formLibro = { nombre: '', paginas: null, descripcion: '' };
  formPrestamo = { id_libro: '', id_autor: '' };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.cargarTodo();
  }

  cargarTodo() {
    this.obtenerAutores();
    this.obtenerLibros();
    this.obtenerPrestamos();
  }

  obtenerAutores() {
    this.http.get<any[]>(this.urlAutores).subscribe(data => this.autores = data);
  }

  obtenerLibros() {
    this.http.get<any[]>(this.urlLibros).subscribe(data => this.libros = data);
  }

  obtenerPrestamos() {
    this.http.get<any[]>(this.urlPrestamos).subscribe(data => this.prestamos = data);
  }

  guardarAutor() {
    this.http.post(this.urlAutores, this.formAutor).subscribe({
      next: () => {
        alert('Autor guardado correctamente');
        this.formAutor = { nombre: '', apellido_paterno: '', apellido_materno: '' };
        this.cargarTodo();
      },
      error: () => alert('Error al conectar con la API de Autores')
    });
  }

  guardarLibro() {
    this.http.post(this.urlLibros, this.formLibro).subscribe({
      next: () => {
        alert('Libro guardado correctamente');
        this.formLibro = { nombre: '', paginas: null, descripcion: '' };
        this.cargarTodo();
      },
      error: () => alert('Error al conectar con la API de Libros')
    });
  }

  guardarPrestamo() {
    const payload = {
      id_libro: Number(this.formPrestamo.id_libro),
      id_autor: Number(this.formPrestamo.id_autor)
    };
    this.http.post(this.urlPrestamos, payload).subscribe({
      next: () => {
        alert('Préstamo registrado con éxito');
        this.formPrestamo = { id_libro: '', id_autor: '' };
        this.obtenerPrestamos();
      },
      error: () => alert('Error al registrar préstamo')
    });
  }

  formatearFecha(fechaStr: string): string {
    return new Date(fechaStr).toLocaleDateString('es-MX');
  }
}