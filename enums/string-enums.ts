// String Enums

enum Direction {
    Up = "UP",
    Down = "DOWN",
    Left = "LEFT",
    Right = "RIGHT"
}

console.log(Direction.Up);
console.log(Direction.Down);
console.log(Direction["Right"])

enum Roles {
    User = "USER",
    Admin = "ADMIN",
    ContentCreator = "CONTENT_CREATOR"
}

const user1 = {
    name: "Amir",
    age: 17,
    role: Roles.User
};

console.log(user1);