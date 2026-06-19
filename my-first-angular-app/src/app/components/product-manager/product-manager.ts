import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

// Uso este tipo para que el filtro solo acepte estos dos ordenes.
type SortOrder = 'asc' | 'desc';

@Component({
  selector: 'app-product-manager',
  standalone: true,
  imports: [],
  templateUrl: './product-manager.html',
  styleUrl: './product-manager.css'
})

export class ProductManager implements OnInit {

  products: Product[] = [];
  errorMessage = '';
  // El filtro inicia en ascendente para que los nombres salgan de A a Z.
  sortOrder: SortOrder = 'asc';

  constructor(private productService: ProductService) {}

  // Este getter prepara la lista que se muestra en la tabla sin cambiar la lista original.
  get sortedProducts(): Product[] {
    return [...this.products].sort((a, b) => {
      const comparison = a.name.localeCompare(b.name, 'es', { sensitivity: 'base' });

      return this.sortOrder === 'asc' ? comparison : -comparison;
    });
  }

  // Cuando carga el componente, busco los productos del json-server.
  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: () => {
        this.errorMessage = 'No se pudieron cargar los productos.';
      }
    });
  }

  // Esta funcion cambia el orden cuando el usuario usa el selector del filtro.
  setSortOrder(order: string): void {
    this.sortOrder = order === 'desc' ? 'desc' : 'asc';
  }

}
