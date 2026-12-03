import { Component, inject, input, signal } from '@angular/core';
import { ProductsList } from '../products-list/products-list';
import { CartService } from '../../Services/cart/cart.service';
import { CartItems } from '../cart-items/cart-items';

@Component({
  imports: [CartItems],
  selector: 'app-cart',
  styleUrl: './cart.scss',
  templateUrl: './cart.html',
})
export class Cart {
        cartService = inject(CartService);
}
