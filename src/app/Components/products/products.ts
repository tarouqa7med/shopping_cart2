import { Component, inject, input } from '@angular/core';
import { ProductModel } from '../../Models/product.model';
import { CartService } from '../../Services/cart/cart.service';

@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.scss',
  templateUrl: './products.html',
})
export class Products {
        product = input.required<ProductModel>();

        cartService = inject(CartService);

        addProduct(product: ProductModel) {
                this.cartService.addProduct(product);
        }
}
