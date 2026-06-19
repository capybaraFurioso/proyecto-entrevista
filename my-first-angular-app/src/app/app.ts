import { Component } from '@angular/core';
import { ProductManager } from './components/product-manager/product-manager';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductManager],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}