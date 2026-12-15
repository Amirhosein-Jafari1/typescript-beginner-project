let person:[string,number]=["ali", 20];

console.log(person[0]);
console.log(person[1]);

// Tuple Limitations
let pair:[string,number]=["23",3];

// pair = ["23",12,true]; // error

// pair[0]= 100;

//Optional Tuples

type PersonInfo=[string,number,boolean?];

let person1:PersonInfo=["sara",28]
let person2:PersonInfo=["ali",22,true];

// Rest Operator in Tuple

type Contact=[string,...number[]];

const test:Contact=["amir",12,14,25,83];

console.log(test[4]);

// ReadOnly Tuples

type Point = readonly [number,number];

const circle:Point=[0,0];

// circle[0]=12 //error