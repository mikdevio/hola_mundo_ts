console.log("0104 Typescript objetos.");

enum Sizes{
    Small = "s",
    Medium = "m",
    Large = "l",
    Extralarge = "xl",
};

const ObjectBase: {readonly id: number, name: string, size: Sizes} = {
    id: 1,
    name: "",
    size: Sizes.Small,
};

console.log(ObjectBase);

// Para simplificar la definicion de los tipos de los parametros de una clase
// se usa la definicion externa de los tipos

type Address = {
    number: number,
    street: string,
    country: string,
};

type Person = {
    readonly id: number, 
    name: string, 
    size: Sizes,
    address: Address,
};

const PersonBase : Person = {
    id: 1,
    name: "Persona 1 ",
    size: Sizes.Small,
    address: {
        number: 1,
        street: "St. Thomas 1405",
        country: "Nirvania"
    },
};

console.log(PersonBase);

// Uso de los objetos
const arr_person_1: Person[] = [];
const arr_person_2: Array<Person> = [];

console.log([arr_person_1, arr_person_2]);