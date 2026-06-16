import { Customer } from "../models/CustomerModel";
import { CustomerRol } from "../enums/CustomerRol";
import { createCustomer } from "../data/CustomerData";
let nextId = 1;

export const createCustomers = (
    name:string,
    lastName:string,
    age:number,
    rol: CustomerRol
): Customer => {
    const customer:Customer={
        id:nextId,
        name,
        age,
        lastName,
        rol,
    };
    createCustomer.push(customer);
    nextId++
    return customer;
}

export const getAllCustomers = (): Customer[] => {
    return createCustomer;
}

export const updateCustomers = (
    id:number,
    name?:string,
    lastName?:string,
    age?:number,
    rol?:CustomerRol
): Customer | undefined => {
    const customer= createCustomer.find(customer => customer.id === id)
       
    if(!customer){
        return undefined
    }
    if(name !== undefined){
        customer.name = name;
    }if(lastName !== undefined){
        customer.lastName = lastName;
    }if(age !== undefined){
        customer.age = age;
    }if(rol !== undefined){
        customer.rol = rol; 
    } 
    return customer
}

export const deleteCustomer = (id:number): boolean =>{
    const deletedCustomer = createCustomer.findIndex(customer => customer.id === id)

    if(deletedCustomer === -1){
        return false;
    }
    createCustomer.splice(deletedCustomer,1);
    return true;
}