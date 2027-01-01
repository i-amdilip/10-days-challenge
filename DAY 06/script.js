// TASK 1

const student = {
    name: "Dilip",
    age: 19,
    course: "CS & AI",
    marks: { html: 80, css: 75, js: 90 },
};

console.log(student.name);
console.log(student.course);
console.log(student.marks.js);
student.city = "Delhi";
console.log(student.city);
student.age = 21;
delete student.course;

console.log(student);



// TASK 2
let Tmarks =0;
for(let nums in student.marks){
    Tmarks += student.marks[nums];
}
let Avg = Tmarks / Object.keys(student.marks).length;
console.log("Total Marks: " + Tmarks);
console.log("Average Marks: " + Avg.toFixed(2));

//TASK 3
function introduce(){
    console.log(`Hi ,I am ${student.name} and I am ${student.age} years old.`);
}

introduce();

//TASK 4    
const products = [
{ name: "Pen", price: 10, inStock: true },
{ name: "Book", price: 250, inStock: false },
{ name: "Bag", price: 800, inStock: true },
];

const inStockProductNames = products
    .filter((product) => product.inStock)
    .map((product) => product.name);
console.log(inStockProductNames);

const totalPrice = products.reduce((total, product) => total + product.price, 0);
console.log(`Total Price: ${totalPrice}`);

const book = products.find((product) => product.name === "Book");
console.log(book);

//Task 5
let text = " Hello JavaScript "
let a =text.trim();
console.log(a);
console.log(a.toUpperCase());
console.log(a.length);
a = a.replace("JavaScript", "World");
console.log(a);
a = a.replace("World", "JavaScript");
console.log(a.includes("Script"));
console.log(a.slice(0, 5));


//task 6 
let words = "I love learning JavaScript";
let count=0;
let arr = words.split(" ");
console.log(`Words: ${arr.length}`);

words = "hello";
arr = words.split("");
arr.reverse();
console.log(`Reversed: ${arr.join("")}`);

let reversedString = "";
for (let i = words.length - 1; i >= 0; i--) {
    reversedString += words[i];
}
console.log(`Reversed: ${reversedString}`);

//task 7

function isPalindrome(str) {
    const reversedStr = str.split("").reverse().join("");
    return str === reversedStr;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("Madam"));

// Task 8
const sentence = "learning js is fun";
const capitalizedSentence = sentence
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
console.log(capitalizedSentence);

// Bonus
const counts = {};
for (const ch of "banana") {
    counts[ch] = (counts[ch] || 0) + 1;
}
console.log(counts);

