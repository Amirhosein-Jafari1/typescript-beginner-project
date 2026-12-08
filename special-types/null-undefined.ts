let something:null= null;
let nothing:undefined = undefined;

function greet(name?:string | null){
    if(name === null){
        console.log("hello noname")
    }else {
        console.log(`hello ${name}`)
    }
}

greet();