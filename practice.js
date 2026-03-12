
// Function
function greet(name){
    console.log("Hello " + name);
}

greet("Karthik");

// Arrow Function
const add = (a,b) => {
    return a + b;
}

console.log("Addition:", add(5,3));

// Scope

let globalVar = "I am global";

function testScope(){

    let localVar = "I am local";

    console.log(globalVar);
    console.log(localVar);

}

testScope();

// Array

let skills = ["HTML","CSS","JavaScript","React"];

console.log(skills);
console.log(skills[1]);

// Iterating Through Array (for loop)

let numbers = [10,20,30,40];

for(let i=0;i<numbers.length;i++){

    console.log(numbers[i]);

}

// Map Function

let prices = [100,200,300];

let newPrices = prices.map(function(price){

    return price + 10;

});

console.log(newPrices);

// Object

let student = {

    name:"Karthik",
    age:22,
    course:"IT"

};

console.log(student.name);
console.log(student.course);

// for loop

for(let i=1;i<=5;i++){

    console.log("Number:", i);

}

// While loop

let i = 1;

while(i <= 5){

    console.log("Count:", i);

    i++;

}

// for of loop

let fruits = ["Apple","Banana","Mango"];

for(let fruit of fruits){

    console.log(fruit);

}

// For in loop

let person = {

    name:"Karthik",
    city:"Hosur",
    role:"Developer"

};

for(let key in person){

    console.log(key + ":" + person[key]);

}