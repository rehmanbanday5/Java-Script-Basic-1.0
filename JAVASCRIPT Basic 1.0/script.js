// word vs keyword

// Rehman is a word
// if , else , for is a Keyword

// -------------------------------------------------------------------------------------------------

// Var Let Const -> Data Store

var name = "Rehman";
const idol = "SMW";
console.log(name);
console.log(idol);

// ----------------------------------------------------------------------------------------------------

// Hoisting -> Variable and functions are hoisted which means there declaration is moved on the top
//              of the code

var a; // Declaration
console.log(a);
a = 12; // Initializaton

// -----------------------------------------------------------------------------------------------------

// Types in JS -> Primitive and References

// Primitives : Number , string , undefined , null , boolean
// References : {} , () , []
// Aisi koi bhi value jis ko copy karnai par real value copy nahi hota, balki us mai value ka reference
// pass ho jata, usai hum reference value kahte hai, aur jiska copy karnai par real copy ho jaye
// wo value primitive type hoti hai

var a = [1, 2, 3, 4];
var b = a;

b.pop();

console.log(a);
console.log(b);

// -----------------------------------------------------------------------------------------------------

// Condtional
//  if-else  ,  else-if

if (11 > 12) {
} else if (12 > 13) {
} else if (14 > 16) {
} else {
}

// ----------------------------------------------------------------------------------------------------

// Loops
//  For , While

for (var i = 0; i < 11; i++) {
  console.log(i);
}

var a = 12;

while (a < 20) {
  a++;
}

//-----------------------------------------------------------------------------------------------------

// Functions:
//           1) When you want to run your code in future
//           2) When you want to reuse your code
//           3) When you want to run your code again & again with different data

function Introduction() {
  console.log("Abdul Rehman");
  console.log(20);
  console.log("Szabist");
  console.log("SMW");
}

Introduction();

//  Argument  -> Real value given when creating a function
//  Parameter -> Variables where value is stored

function Introduction(a, b, c) {
  //Prameter
  console.log(a, b, c);
}

Introduction(10, 13, 14); //Arguments

// ---------------------------------------------------------------------------------------------------

// Arrays -> To Store more than one value

var arr = [12, 13, 14, 15];

arr.push(16); // Add value in Array
arr.pop(); // Delte last value in Array
arr.unshift(10); // To add value in starting
arr.shift(16); // Delete first value in Array
arr.splice(2, 1); // Delete value of your own choice (delte 2 index value only 1 )

// ---------------------------------------------------------------------------------------------------

// Objects -> Store Data of an individual in a key value pair
