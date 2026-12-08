"use strict";
let height = Number(prompt("قد خود را بر اساس متر وارد کنید"));
let weight = Number(prompt("وزن خود را بر اساس کیلوگرم وارد کنید"));
let BMI = weight / height ** 2;
alert(BMI);
if (BMI > 18.5 && BMI < 25) {
    alert("شما دارای وزن نرمال هستید");
}
else if (BMI > 25) {
    alert("شما دارای اضافه وزن هستید");
}
else {
    alert("شما دارای کمبود وزن هستید");
}
