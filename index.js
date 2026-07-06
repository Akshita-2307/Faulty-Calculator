let random = Math.random();
console.log(random);

let a = Number(prompt("Enter first number"));
let c = prompt("Enter operation");
let b = Number(prompt("Enter second number"));

if (random > 0.1) {
    
    if (c == "+") {
        alert(a + b);
    } else if (c == "-") {
        alert(a - b);
    } else if (c == "*") {
        alert(a * b);
    } else if (c == "/") {
        alert(a / b);
    } else {
        alert("Invalid operator");
    }
} else {
   
    if (c == "+") {
        alert(a - b);
    } else if (c == "-") {
        alert(a / b);
    } else if (c == "*") {
        alert(a + b);
    } else if (c == "/") {
        alert(a ** b);
    } else {
        alert("Invalid operator");
    }
}