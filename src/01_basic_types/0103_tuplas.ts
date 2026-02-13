console.log("0103 Typescript tuplas.");


// Definir tuplas, con numeroo de elementos y tipos fijos
let tuple_1: [number, string, boolean] = [12.15, "Mike", true];

// Una tupla no se puede modificar por lo tanto:
tuple_1.push(14);       // Genera un error al momento de compilar
console.log(tuple_1);