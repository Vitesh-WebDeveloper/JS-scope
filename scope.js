// Task - A
// 1.create a variable outside function and use it inside function.
let name = "vitesh";
function showName() {
  console.log(name);
}
showName();
// output = vitesh
// it is working it means we can use the variable inside the function which is outside the scope.

//Task - B
// 2.create a variable inside function and prove it cannot be used outside the function.
function planet() {
    let b = "earth";
    console.log(b);
}
planet();
// console.log(b);(this gives an error becaz we cannot use the inside scope variables outside the scope)


//task - c
// 3.create a if block with let and prove it works only inside block.
if (true) {
    let fruit = "mango";
    var vege = "potato"
    console.log(fruit);
    console.log(vege);
}
console.log(vege);//(it doesn'nt give error becaz var is global scope element)
// console.log(fruit);(it gives an error becaz let is block scope element)

//task - d
/*4.create one example showing:
var works oustide block
let doesn'nt work ouside block
*/
if (true) {
     var bigbro = "elder"
    let smallbro = "younger"
}
console.log(bigbro);//var is a global scope element so it gives the output even outside the scope
//console.log(smallbro);let is a block scope element it gives and error when we try to access outside the scope

// mini challenge
let message = "Iam global"
function first() {
    let insideFirst = "iam inside first";
    // why is message accessible inside function :  becaz inner function has the access of taking outer variables
    console.log(message);
    console.log(insideFirst);
}
first();
// console.log(insideFirst); (why is insideFirst not accessible outside function : becaz insideFirstis block scoped)
