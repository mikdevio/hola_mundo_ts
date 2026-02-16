console.log("0205 Typescript advanced types chain operator.");

function getUser(id: number) {
    if(id < 0){
        return null;
    }
    return {
        id: 1,
        name: 'Philiph',
        created_at: new Date(),
    }
}

const user_1 = getUser(-1);
const user_2 = getUser(2);

// Se usar el operador ? para definir un parametro 
// que podria ser null o undefined
console.log('usuario', user_1?.created_at);
console.log('usuario', user_2?.created_at);

// Una forma de evitar el operador optional chain
if(user_1 && user_1.created_at) {
    console.log(user_1.created_at);
}

// Otros usos del operador optional chain
const arr_1 = null;
console.log('Llamando array [0]:', arr_1?.[0]);

// Funciones con operador optional chain
const fn5:any = null;

console.log('Llamando funcion nula fn5():', fn5?.());