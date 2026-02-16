console.log("0206 Typescript advanced types chain nullish coalesing.");

// Nullish coalesing operator
const difficulty: number | null = null;

// Definimos uno de los parámetros de la clase 
// usando el operador ??, para definir alternativas
// es decir si difficulty es nulo se retorna 1.

const user_1 = {
    username: 'Mikdev_io',
    difficulty: difficulty ?? 1,
};

console.log(user_1);