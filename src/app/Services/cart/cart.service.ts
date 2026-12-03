import { Service, signal } from '@angular/core';
import { CartModel, ProductModel } from '../../Models/product.model';
import { it } from 'node:test';

@Service()
export class CartService {
        productsCart = signal<CartModel[]>([]);

        addProduct(product: ProductModel) {
                this.productsCart.update((val) => {
                        let exist = this.productsCart().some((item) => item.id === product.id);
                        if (exist) {
                                return val.map((item) => {
                                        if (item.id == product.id) {
                                                item.quantity++;
                                                return { ...item };
                                        }
                                        return item;
                                })
                        } else {
                                return [...val, {...product, quantity: 1}];
                        }
                })
        }
}
