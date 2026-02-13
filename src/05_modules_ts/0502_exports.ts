console.log("0502 Typescript modules exports named and default.");

// Importacion de clase y objeto desde modulo Person, así los exports
// por defecto se llaman directamente sin llaves y los named exports
// usando las llaves.

import Person, {DEFAULT_PERSON} from "./modules/Person.js";

const person_1: Person = new Person("Marcus", "Valerium");

console.log(person_1);
console.log(DEFAULT_PERSON);