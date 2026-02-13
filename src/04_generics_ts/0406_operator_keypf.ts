console.log("0405 Typescript Generic herencia.");


// Con el operador keyof se obtiene 
type Calendar = {
    id: string,
    source: string,
    owner: string,
}

const calendar: Calendar = {
    id:"FASDAFAS0001",
    source:"Google",
    owner: "me",
}

function getProp<T>(objeto: T, prop: keyof T):  unknown {
    return objeto[prop];
}

getProp<Calendar>(calendar, 'id');
getProp<Calendar>(calendar, 'source');
getProp<Calendar>(calendar, 'owner');
// getProp<Calendar>(calendar, 'Nonexistanceprop'); // Error la propiedad no existe en el calendario
