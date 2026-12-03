import { Component, signal } from '@angular/core';
import { ProductModel } from './Models/product.model';
import { HeaderDirective } from './Directives/header';
import { ProductsList } from './Components/products-list/products-list';
import { CartItems } from './Components/cart-items/cart-items';
import { Cart } from './Components/cart/cart';

@Component({
  imports: [HeaderDirective, ProductsList, CartItems, Cart],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
        Products = signal<ProductModel[]>([
                { id: 0, name: "Logitech G502 Gaming Mouse", description: "High-precision wired gaming mouse featuring customizable weights, programmable buttons, and the HERO optical sensor.", price: 22.5, image: "1.png" },
                { id: 1, name: "Cooler Master Devastator 3", description: "Ergonomic gaming keyboard and mouse combo with customizable seven-color LED backlighting and durable tactile keys.", price: 24, image: "2.png" },
                { id: 2, name: "X4 Laptop Cooling Pad", description: "Portable laptop cooling pad with quiet high-speed fans and adjustable height angles to prevent overheating.", price: 18, image: "3.png" },
                { id: 3, name: "Western Digital 1TB HDD", description: "Reliable portable 1TB external hard drive offering fast USB file transfers and easy plug-and-play backup.", price: 65, image: "4.png" },
                { id: 4, name: "HP E27m Conferencing Monitor", description: "27-inch QHD monitor with USB-C connectivity, built-in pop-up webcam, and integrated speakers for video conferencing.", price: 305.95, image: "5.png" },
                { id: 5, name: "Logitech C310 Webcam", description: "Crisp 720p HD webcam featuring automatic light correction and a built-in noise-reducing microphone for clear calls.", price: 49.99, image: "6.png" },
                { id: 6, name: "ZealSound K66 Microphone", description: "Plug-and-play USB condenser microphone delivering clear studio-grade audio with gain control for streaming and podcasts.", price: 34.99, image: "7.png" },
                { id: 7, name: "HP OMEN 45L Desktop", description: "High-performance gaming desktop powered by an Intel Core i7-13700KF processor with advanced cryo-chamber cooling.", price: 3769, image: "8.png" },
                { id: 8, name: "HP Envy x360", description: "Versatile 14-inch 2-in-1 touchscreen laptop equipped with 16GB RAM and a fast 512GB NVMe SSD.", price: 774.05, image: "9.png" },
                { id: 9, name: "HOMCOM Gaming Chair", description: "Ergonomic swivel gaming chair with an extendable footrest, lumbar support, and adjustable reclining backrest for comfort.", price: 230.81, image: "10.png" },
                { id: 10, name: "Intel Ultra 9 285K", description: "Flagship desktop processor engineered for extreme gaming performance, heavy multitasking, and AI-accelerated content creation.", price: 632, image: "11.png" },
                { id: 11, name: "Palit RTX 5090 GameRock", description: "Enthusiast-grade graphics card featuring 32GB GDDR7 memory, factory overclocking, and next-gen ray tracing for 4K gaming.", price: 8090.26, image: "12.png" }
        ]);
}
