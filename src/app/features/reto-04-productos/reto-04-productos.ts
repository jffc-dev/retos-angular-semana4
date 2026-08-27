import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { IProducto } from '../../interfaces/producto.interface';
import { ProductoService } from '../../services/producto-service';
import { NotificacionService } from '../../services/notificacion-service';
import { ToastContainer } from '../reto-03-notificaciones/toast-container/toast-container';

@Component({
  selector: 'app-reto-04-productos',
  imports: [FormsModule, ToastContainer],
  templateUrl: './reto-04-productos.html',
})
export class Reto04Productos {
  productoService = inject(ProductoService);
  notificacionService = inject(NotificacionService);

  busqueda = signal('');
  guardando = signal(false);

  // El mismo formulario sirve para crear y para editar.
  formulario: Omit<IProducto, 'id'> = { name: '', price: 0, image: '' };

  productoEnEdicionId: string | null = null;

  productosFiltrados = computed(() => {
    const texto = this.busqueda().toLowerCase();

    if (texto === '') {
      return this.productoService.productos();
    }

    return this.productoService.productos().filter((producto) => {
      return producto.name.toLowerCase().includes(texto);
    });
  });

  constructor() {
    this.productoService.listarProductos();
  }

  guardarProducto() {
    if (this.formulario.name === '' || this.formulario.price <= 0) {
      this.notificacionService.show('Escribe un nombre y un precio valido', 'error');
      return;
    }

    this.guardando.set(true);

    // Si no hay id en edicion creamos, si lo hay actualizamos.
    const eraEdicion = this.productoEnEdicionId !== null;

    const peticion = eraEdicion
      ? this.productoService.actualizarProducto(this.productoEnEdicionId!, this.formulario)
      : this.productoService.crearProducto(this.formulario);

    peticion.subscribe({
      next: () => {
        this.productoService.listarProductos();
        this.cancelarEdicion();
        this.notificacionService.show(
          eraEdicion ? 'Producto actualizado' : 'Producto creado',
          'exito',
        );
      },
      error: (fallo: HttpErrorResponse) => {
        // 401 = la base no deja insertar (Row Level Security).
        if (fallo.status === 401) {
          this.notificacionService.show('La base no permite crear productos (401)', 'error');
        } else {
          this.notificacionService.show('No se pudo guardar el producto', 'error');
        }
        this.guardando.set(false);
      },
      complete: () => {
        this.guardando.set(false);
      },
    });
  }

  editarProducto(producto: IProducto) {
    this.productoEnEdicionId = producto.id;
    this.formulario = {
      name: producto.name,
      price: producto.price,
      image: producto.image,
    };
  }

  eliminarProducto(producto: IProducto) {
    const confirmado = confirm('Seguro que quieres eliminar ' + producto.name + '?');

    if (!confirmado) {
      return;
    }

    this.productoService.eliminarProducto(producto.id).subscribe({
      next: () => {
        this.productoService.listarProductos();
        this.notificacionService.show('Producto eliminado', 'info');

        if (this.productoEnEdicionId === producto.id) {
          this.cancelarEdicion();
        }
      },
      error: () => {
        this.notificacionService.show('No se pudo eliminar el producto', 'error');
      },
    });
  }

  cancelarEdicion() {
    this.productoEnEdicionId = null;
    this.formulario = { name: '', price: 0, image: '' };
  }

  recargar() {
    this.productoService.listarProductos();
    this.cancelarEdicion();
    this.notificacionService.show('Lista recargada desde Supabase', 'info');
  }
}
