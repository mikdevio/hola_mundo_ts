console.log("0401 Typescript Generic functions.");


/* Cuando se tiene una funcion que puede aceptar varios tipos para 
un argumento, una forma de resolver el problema es creando varias 
funciones log */
console.log("Funciones sin genericos");

function log(a: string, b: string) {
    console.log(a, b);
}

function logN(a: string, b: number) {
    console.log(a, b);
}

log('dato', 'combinado');
logN('dato', 0.12458);

/* 
La funcion con generics se veria de la siguiente forma
El tipo generico <T> permite asignar a la funcion el tipo
de uno o varios argumentos*/

console.log("Funciones con genericos");

function logG<T>(a: string, b: T): T {
    console.log(a, b);

    return b;
};

const b_1 = logG<number>('dato', 1.12644);
const b_2 = logG<string>('dato', 'combinado');

console.log(b_1, b_2);


function logH<T, V>(a: T, b: V): V {
    console.log(a, b);

    return b;
};

const b_3 = logH<string, number>('dato', 42.1562);
const b_4 = logH<number, string>(42.1562, 'dato');

console.log(b_3, b_4);

// Generics con promises
async function fetchData<T>(resources: string): Promise<T> {
    const res = await fetch(`${resources}`);
    return res.json();
}

type User = {
    id: string,
    name: string,
}

async function main() {
    const user = await fetchData<User>('/usuarios');
    console.log(user.id);
}

main();