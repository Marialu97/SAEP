import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  variations: any[];
}

interface Movement {
  id?: number;
  productId: number;
  type: string;
  quantity: number;
  date: string;
  user: string;
  reason: string;
}

@Component({
  selector: 'app-stock-mgmt',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './stock-mgmt.component.html',
  styleUrls: ['./stock-mgmt.component.css']
})
export class StockMgmtComponent implements OnInit {
  products: Product[] = [];
  movements: Movement[] = [];
  selectedProduct: Product | null = null;
  movementType: string = 'entrada';
  quantity: number = 0;
  movementDate: string = new Date().toISOString().split('T')[0];
  reason: string = '';
  alertMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadProducts();
    this.loadMovements();
  }

  loadProducts() {
    this.http.get<Product[]>('http://localhost:3009/products').subscribe(products => {
      this.products = products.sort((a, b) => a.name.localeCompare(b.name));
    });
  }

  loadMovements() {
    this.http.get<Movement[]>('http://localhost:3009/movements').subscribe(movements => {
      this.movements = movements.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    });
  }

  selectProduct(product: Product) {
    this.selectedProduct = product;
    this.alertMessage = '';
  }

  registerMovement() {
    if (!this.selectedProduct || this.quantity <= 0) {
      alert('Selecione um produto e informe uma quantidade válida.');
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const movement: Movement = {
      productId: this.selectedProduct!.id,
      type: this.movementType,
      quantity: this.quantity,
      date: this.movementDate,
      user: currentUser.username,
      reason: this.reason
    };

    // Register movement
    this.http.post('http://localhost:3009/movements', movement).subscribe(() => {
      // Update product stock
      const newStock = this.movementType === 'entrada' ?
        this.selectedProduct!.stock + this.quantity :
        this.selectedProduct!.stock - this.quantity;

      this.http.patch(`http://localhost:3009/products/${this.selectedProduct!.id}`, { stock: newStock }).subscribe(() => {
        this.loadProducts();
        this.loadMovements();
        this.selectedProduct = null;
        this.quantity = 0;
        this.reason = '';

        // Check for low stock alert
        if (newStock <= this.selectedProduct!.minStock) {
          this.alertMessage = `Alerta: Estoque baixo para ${this.selectedProduct!.name}. Estoque atual: ${newStock}`;
        }
      });
    });
  }

  getProductName(id: number): string {
    const product = this.products.find(p => p.id === id);
    return product ? product.name : 'Produto não encontrado';
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
