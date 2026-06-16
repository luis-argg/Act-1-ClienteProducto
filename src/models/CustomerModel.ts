import { CustomerRol } from "../enums/CustomerRol";

export interface Customer{
    id:number,
    name:string,
    lastName:string
    age:number,
    rol:CustomerRol
}