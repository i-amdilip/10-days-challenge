//TASK 1
const name = "Dilip";
const city = "New Delhi";
let age = 18;

//TASK 2
console.log(`My Name is ${name} and I am ${age} years old. I live in ${city}.`);

//TASK 3
let width = 8;
let height = 5;
console.log(`The area of the rectangle is ${width * height}.`);
console.log(`The perimeter of the rectangle is ${2 * (width + height)}.`);


//TASK 4
let temp = 37;
//F = C x 9 / 5 + 32 .
let fahrenheit = (temp * 9 / 5) + 32;
console.log(`The temperature in Fahrenheit is ${fahrenheit}.`);


// TASK 5
let tf = true;
let arr = [];
let x ;

console.log(typeof(name));
console.log(typeof(age));
console.log(typeof(tf));
console.log(typeof(arr));
console.log(typeof(x));

//TASK 6

console.log("5" + 2);  
console.log("5" - 2);     
console.log("5" * "2");     
console.log(Number("abc"));    
console.log(true + 1);  

//"5" + 2 results in "52" because the + operator concatenates the string "5" with the number 2, converting the number to a string in the process.
//"5" - 2 results in 3 because the - operator performs numeric subtraction, converting the string "5" to a number before subtracting 2.


//TASK -7
let a = 10;
let b = 20;
let chk = a;
console.log(`Before swapping: a = ${a}, b = ${b}`);
a = b;
b = chk;

console.log(`After swapping: a = ${a}, b = ${b}`);

//BONUS 
let num = 4567;
console.log(`Last digit : ${num%10}`);
console.log(`Remaining digits : ${Math.floor(num/10)}`);
console.log(`Remainder of 7 / 2: ${7%2}`);
console.log(`Remainder of 10 / 2: ${10%2}`);

let totalbill =1250;
console.log(`Each pays: ${(totalbill/4).toFixed(2)}`);
