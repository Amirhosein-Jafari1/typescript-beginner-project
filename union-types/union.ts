type ID = string | number;

let id: ID;

id = 101;
id = "abc123";
// id = true; // error


function greet(name: string | undefined) {
    if (name) {
        return `hello ${name}`;
    }

    return `hello`;
}

greet(undefined);
greet("ALI");

// enum Direction {
//     Up = "UP", Down = "DOWN"
// }

type DirectionByUnion = "UP" | "DOWN";

let direction: DirectionByUnion;

direction = "UP"


// Type Guard
function printId(id: ID) {
    if (typeof id === "string") {
        console.log(`ID: ${id.toUpperCase()}`);
    }
    if (typeof id === "number") {
        console.log(`ID: ${id.toFixed(0)}`);
    }
}