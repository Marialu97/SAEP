import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Product {
  id?: number;
  name: string;
  description: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  variations: any[];
}

@Component({
  selector: 'app-prod-reg',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './prod-reg.component.html',
  styleUrls: ['./prod-reg.component.css']
})
export class ProdRegComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm: string = '';
  showForm: boolean = false;
  editingProduct: Product | null = null;
  productForm: Product = {
    name: '',
    description: '',
    category: '',
    stock: 0,
    minStock: 0,
    unit: 'unidade',
    variations: []
  };

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.http.get<Product[]>('http://localhost:3009/products').subscribe(products => {
      this.products = products;
      this.filteredProducts = products;
    });
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  showAddForm() {
    this.editingProduct = null;
    this.productForm = {
      name: '',
      description: '',
      category: '',
      stock: 0,
      minStock: 0,
      unit: 'unidade',
      variations: []
    };
    this.showForm = true;
  }

  editProduct(product: Product) {
    this.editingProduct = product;
    this.productForm = { ...product };
    this.showForm = true;
  }

  saveProduct() {
    if (this.editingProduct) {
      this.http.put(`http://localhost:3009/products/${this.editingProduct.id}`, this.productForm).subscribe(() => {
        this.loadProducts();
        this.showForm = false;
      });
    } else {
      this.http.post('http://localhost:3009/products', this.productForm).subscribe(() => {
        this.loadProducts();
        this.showForm = false;
      });
    }
  }

  deleteProduct(product: Product) {
    if (product.id && confirm('Tem certeza que deseja excluir este produto?')) {
      this.http.delete(`http://localhost:3009/products/${product.id}`).subscribe(() => {
        this.loadProducts();
      });
    }
  }

  cancelForm() {
    this.showForm = false;
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
