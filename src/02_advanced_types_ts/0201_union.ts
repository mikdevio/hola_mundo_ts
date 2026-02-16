console.log("0201 Typescript advanced types union.");

// Asignar doble tipo de un a variable
let puntaje: number | string = 98.0;
console.log(puntaje);

// Dos tipos
type Animal = {
    id: number,
    state: string,
}

type Usuario = {
    id: number,
    name: string,
}

// Asignar doble tipo a un objeto
let animal: Usuario | Animal = {id: 1, state:''};
console.log(animal);

// Asignar doble tipo a un parámetro de función
function sumTwo(n: number | string): number {
    if(typeof n === 'number') {
        return n + 2;
    }
    return parseInt(n) + 2;
}

console.log('La suma 5 + 2 es ', sumTwo(3));
console.log('La suma 7 + 2 es ', sumTwo('7'));
