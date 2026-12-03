import { Component, inject, input } from '@angular/core';
import { CartModel } from '../../Models/product.model';
import { CartService } from '../../Services/cart/cart.service';

@Component({
  imports: [],
  selector: 'app-cart-items',
  styleUrl: './cart-items.scss',
  templateUrl: './cart-items.html',
})
export class CartItems {
        cartItem = input.required<CartModel>();
        cartService = inject(CartService);

        isActive: boolean = true;
}
