import { Component, input } from '@angular/core';
import { CartModel } from '../../Models/product.model';

@Component({
  imports: [],
  selector: 'app-cart-items',
  styleUrl: './cart-items.scss',
  templateUrl: './cart-items.html',
})
export class CartItems {
        cartItem = input.required<CartModel>();
}
