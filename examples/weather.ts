let temperture:number = 30;
let isRainy:boolean = false;
let isSunny:boolean = true;

if(temperture >= 30 && isSunny) {
    console.log("هوا آفتابی و گرم است! با لباس خنک بیرون بروید");
} else if(temperture < 30 && isRainy) {
    console.log("هوا بارانی و خنک است! با چتر بیرون بروید");
} else {
    console.log("هوا نامناسب است! بیرون نروید");
}