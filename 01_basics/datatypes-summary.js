//  Primitive

//  7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

const score = 100
const scorevalue = 100.3

const isloggedIn = false 
const outsideTemp = null
let userEmail;
 
const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 3245634564563526345n


// Reference (Non primitive)

// Array, Objects, Functions`

const heros = ["shaktiman", "naagraj", "doga"]
let myObj = {
       name : "hitesh",
       age : 22,

}

const myFunction = function(){
       console.log("Hello world");
       
}

console.log(typeof anotherId);

// +++++++++++++++++++++++++++++++++++++++++++

// Stack (Primitive), Heap (Non-Primitive)

let myYoutubename = "hiteshchoudharydotcom"

let anothername = myYoutubename
anothername = "chaiaurcode"

console.log( myYoutubename);
console.log(anothername);

let userOne = {
    email: "user@gamil.com",
    upi: "user@ybl"
}

let userTwo = userOne

userTwo.email = "hitesh@google.com"

console.log(userOne.email);
console.log(userTwo.email);




