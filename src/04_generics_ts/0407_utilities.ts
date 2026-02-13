console.log("04077 Typescript Generic utilities types.");

// Son utiles cuando queremos definir parametros opcionales
type Point = {
    x: number,
    y: number,
    z: number;
    desc?: string;
}

// En este tipo todos los parametros son 
type OptionalPoint = {
    x?: number,
    y?: number,
    z?: number,
    desc?: string;
}

// Aplicando el comendo Partial converticotos

type PartialPoint = Partial<Point>;
type PartialOptionalPoint = Partial<OptionalPoint>;


const keyVal: Record<string, number> = {
    'I.m str': 42,
}

console.log(keyVal);

// Definicion de diccionario
type kv = {[key: string]: number};

// console.log(kv);

// Descartar parametros de una type
const p: Omit<Point, 'desc' | 'y'> = {
    x: 1,
    // y: 2,
    z: 1,
}

// Seleccionar ciertos parametros de un type
const p1: Pick<Point, 'x' | 'y'> = {
    x:1,
    y:2,
}

// Propiuedades de tipo Readonly
const readOnlyP: Readonly<Point> = {
    x: 1,
    y: 3,
    z: 4,
    desc: 'This is a description',
}

// Error por modificacion de parámetro solo lectura.
// readOnlyP.x = 25;