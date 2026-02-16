console.log("0207 Typescript advanced types type assertion.");

// Cuando de una variable no se conoce el tipo
// se puede forzar con el operador "as" un tipo 
// para dicha variable.

// Ejemplo con clase nula

// Se crea un objeto nulo
const elem: any = null;

// y usando type assertion se define
// un tipo number diferente al null original
// de esta forma se puede usar todos los métodos
// relacionados con el tipo number.
const elem_1 = elem as number;
console.log(elem_1);

// Ejemplo con objeto del DOM, asignandolo como HTMLInputELement
const input_1 = document.getElementById('username') as HTMLInputElement;
input_1.value = "Valor del input";

console.log(input_1.value);

// Otra forma de notacion <Type>:
const input = <HTMLInputElement> document.getElementById('username');
input.value;