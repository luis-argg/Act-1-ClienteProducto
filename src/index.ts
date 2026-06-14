/*
Hacer app en consola desde  consola que almacena datos, mostrar, editar, eliminar, interactivo, constante ejecucion
*/

import PromptSync from "prompt-sync";
import {createProduct} from "./services/ProductService"

const prompt = PromptSync();

const readNumber = (message:string): number =>{
    return Number(prompt(message));
}

const create = (): void =>{
    const name = prompt("Enter the name of the product: ");
    const price = readNumber("Ingresa el precio: ");
    const stock = readNumber("Ingresa el stock: ");

    if(!name || price <= 0 || stock < 0){
        console.log("Error, debes de ingresar datos logicos xd")
        return
    }

    const product = createProduct(name,price,stock);

    console.log("producto creado pibe")
    console.log(product);

}

create();
