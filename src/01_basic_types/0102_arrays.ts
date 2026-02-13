console.log("0102 Typescript arrays.");

let animals: string[] = ["cat", "dog", "frog"];
let numbers: number[] = [1, 2, 3, 4];

console.log(animals);
console.log(numbers);

// Array vacio
let numbersA: Array<number> = [];
let names: Array<string> = [];
let checks: Array<boolean> = [];


// Asignacion de arrays 
numbersA = [12.3, 14.5, 45.23];
names = ["Mike", "Jonh", "Patrik", "Robert"];
checks.push(true);
checks.push(false);

// Fucionalidades por tipo de array
numbersA.map(num => console.log(num.toExponential()));
names.map(name => console.log(name.toLocaleUpperCase()))
checks.map(check => console.log(check.valueOf()));