import { Product } from "../models/ProductModel.js";
import { createProducts} from "../data/ProductData.js"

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
    createProducts.push(product);
    nextId++
    return product;
}

export const getAllProducts = (): Product[] => {
    return createProducts;
}

export const updateProduct = (
    id:number,
    name?:string,
    price?:number,
    stock?:number): Product | undefined =>     {
    const product = createProducts.find(p => p.id === id);
    
    if (!product){
        console.log("This product doesnt exist")
        return undefined;
    }

    if(name!==undefined){
        product.name = name;

    }if(price!==undefined){
        product.price=price;

    }if(stock!==undefined){
        product.stock = stock;
    }
    return product;

}

export const deleteProduct = (id:number): boolean => {
    const productDeleted = createProducts.findIndex(product => product.id === id );

    if(productDeleted === -1){
        return false;
    }

    if(!productDeleted){
        createProducts.slice(productDeleted, 1);
        return true
    }
    
    return true;
}
