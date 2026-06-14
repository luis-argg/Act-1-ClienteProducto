import { Product } from "../models/ProductModel.js";
import { products} from "../data/ProductData.js"

let nextId = 1;

export const createProduct = (
    name:string,
    price:number,
    stock:number
): Product => {
    const product: Product ={
        id: nextId,
        name,
        price,
        stock,
    };
    products.push(product);
    nextId++
    return product;
}
