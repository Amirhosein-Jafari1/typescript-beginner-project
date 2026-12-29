// Numeric Enums 

enum Direction{
    Up = 1,
    Down = 3,
    Left = 5,
    Right = 7
}

let myDirection:Direction = Direction.Up;

console.log(myDirection);
console.log(Direction.Down)
console.log(Direction[3]);
console.log(Direction[Direction.Up]);


