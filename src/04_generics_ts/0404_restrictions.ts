console.log("0404 Typescript Generic constrains.");


// Limites para generics es util al implementarlo en una interface
// el objeto a pasar como parametro debe ser del tipo User.

interface User {
    id: string;
}

function print_1<T extends User>(t: T): T {
    console.log(t);

    return t;
}


// Error de tipo
// print(42);

// Otra forma de extender genericos se aplica usando clases

class UserBase {
    constructor(public id: string){}
}

function print_2<T extends UserBase>(t: T): T {
    console.log(t);
    return t;
}

print_1({id: 'FODDD001', name: 'mik'});
print_2({id: 'DSCF0001', name: 'john'});