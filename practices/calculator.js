"use strict";
let num1 = Number(prompt("enter number1"));
let sumString = "+";
let minString = "-";
let mulString = "*";
let divString = "/";
let operator = prompt(`type your operator:
    ${sumString}
    ${minString}
    ${mulString}
    ${divString}
`);
let num2 = Number(prompt("enter number2"));
function result(a) {
    alert(`your answer is ${a}`);
}
if (operator == sumString) {
    alert(result(num1 + num2));
}
else if (operator == minString) {
    alert(result(num1 - num2));
}
else if (operator == mulString) {
    alert(result(num1 * num2));
}
else if (operator == divString) {
    alert(result(num1 / num2));
}
else {
    alert("your type is wrong");
}
