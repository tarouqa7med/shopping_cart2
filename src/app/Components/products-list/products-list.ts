import { Component, input, output, signal } from '@angular/core';
import { ProductModel } from '../../Models/product.model';
import { Products } from '../products/products';

@Component({
  imports: [Products],
  selector: 'app-products-list',
  styleUrl: './products-list.scss',
  templateUrl: './products-list.html',
})
export class ProductsList {
        products = input.required<ProductModel[]>();
}
