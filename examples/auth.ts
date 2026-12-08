let username:string = "Amirhj87";
let password:number = 987987;
let isLoggedIn:boolean = false;

if(username === "Amirhj87" && password === 987987) {
    isLoggedIn = true;
}

console.log(`auth state : ${isLoggedIn ? "LOGGED-IN" : "LOGGED-OUT"}`);