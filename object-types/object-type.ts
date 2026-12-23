//OBJECT TYPE SIMPLE
// let student : {name:string, age:number} = {name: "ali", age:22};

//OBJECT TYPE USING TYPE
// type StudentType = { name: string, age:number};
// let student: StudentType = {name:"amir", age:17};

// OBJECT TYPE USING INTERFACE
// interface Person {
//     name: string;
//     age: number;
// }
// let student: Person = { name: "Mohammad", age: 13 }

// OPTIONAL PROPERTIES
// interface Product {
//     id: number;
//     name: string;
//     price: number;
//     description?: string;
//     discount?: number;
// }

// const product1: Product = {
//     id: 1, name: "laptop", price: 17000000
// }
// const product2: Product = {
//     id: 2, name: "mobile", price: 10000000, description: "a smartphone", discount: 10
// }


// READONLY OBJECT TYPES
// type User = {readonly id: number, name:string, email:string}

// const user:User = {
//     id: 123,
//     name: "reza",
//     email: "reza@gmail.com"
// }

// user.email = "test@gmail.com"
// user.id = 321; //error