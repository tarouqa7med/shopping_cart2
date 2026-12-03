export type ProductModel = {
        id: number,
        name: string,
        description: string,
        price: number,
        image: string
}

export type CartModel = ProductModel & {
        quantity: number
}