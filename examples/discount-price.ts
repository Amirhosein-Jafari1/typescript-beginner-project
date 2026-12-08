import ts = require("typescript");

let productPrice:number = 15000000;
let discountPercentage:number = 25;
let isDiscountAvailible:boolean = true;

let finallyPrice: number;

if(isDiscountAvailible) {
    finallyPrice = productPrice - (productPrice * discountPercentage) / 100;
} else {
    finallyPrice = productPrice;
}

console.log(finallyPrice);

