import { computed, effect, Service, signal } from '@angular/core';
import { CartModel, ProductModel } from '../../Models/product.model';
import { it } from 'node:test';

@Service()
export class CartService {
        productsCart = signal<CartModel[]>([]);

        // constructor() {
        //         let data = localStorage.getItem("carttt");
        //         if (data == null) {
        //                 this.updateStorage()
        //         } else {
        //                 this.productsCart.set(JSON.parse(data));
        //         }

        //         effect(() => localStorage.setItem("carttt", JSON.stringify(this.productsCart())));
        // }

        // updateStorage() {
        //         localStorage.setItem("carttt", JSON.stringify(this.productsCart()));
        // }

        totalPrice = computed(() => {
                return this.productsCart().reduce((total, current) => {
                        return total + (current.price * current.quantity);
                }, 0);
        })

        totalQuantity = computed(() => {
                return this.productsCart().reduce((total, current) => {
                        return total + current.quantity;
                }, 0);
        })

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
                                return [...val, { ...product, quantity: 1 }];
                        }
                });
                // this.updateStorage();
        }

        removeProduct(product: ProductModel) {
                this.productsCart.update((val) => {
                        let exist = this.productsCart().some((item) => item.id === product.id);
                        if (exist) {
                                return val.map((item) => {
                                        if (item.id == product.id) {
                                                item.quantity--;
                                                return { ...item };
                                        }
                                        return item;
                                }).filter((item) => item.quantity > 0);
                        } else {
                                return [...val, { ...product, quantity: 1 }];
                        }
                });
                // this.updateStorage();
        }

        removeProductBtn(id: number) {
                this.productsCart.update((val) => val.filter((item) => item.id !== id));
                // this.updateStorage();
        }

        clearCart() {
                this.productsCart.set([]);
                // this.updateStorage();
        }
}
