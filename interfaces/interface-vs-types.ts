interface Animal {
    name: string
}

interface Animal {
    age: number
}

const cat: Animal = {
    name: "Cat",
    age: 5
}

// ERROR : Duplicate identifier 'Vechile'

// type Vechile={model:string};
// type Vechile={year:number};

// METHOD TYPE IN INTERFACE
// interface Calculator{
//     add(a:number, b:number):number
// }

// const calculator:Calculator = {
//     add: (a, b) => a + b,
// }

// NESTED TYPES IN INTERFACES
interface Address {
    street: string,
    city: string,
    postCode: string
}

interface User {
    name: string,
    contact: {
        email: string,
        phone?: string
    }
    address:Address
}

const user:User = {
    name: "Amirhosein",
    contact: {
        email: "info@example.com",
        phone: "0918xxxxxxx"
    },
    address: {
        street: "Besharat",
        city: "Arak",
        postCode: "123456789"
    }
}

// EXTANDING INTERFACES

interface Rectangle {
    width: number,
    height: number
}

interface ColoredRectangle extends Rectangle {
    color: string,
    size?: number
}

const rectangle: ColoredRectangle = {
    width: 20,
    height: 15,
    color: "red"
}