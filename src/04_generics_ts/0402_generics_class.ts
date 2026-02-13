console.log("0402 Typescript Generic classes.");

// Definiendo tipo
type Computer = {
    switch_on: () => void;
    switch_off: () => void;
}

// Clase con tipo generico
class Programmer<T> {
    computer: T;

    constructor(t:T) {
        this.computer = t;
    }
}

// Usando clases con genericos
const programmer_1 = new Programmer<Computer>({
    switch_on: ()=>{console.log('Computer switching on...')}, 
    switch_off: ()=>{console.log('Computer switching off...')}
});

// Accediendo a las funciones del tipo mediante clase con generico <T>
programmer_1.computer.switch_off();
programmer_1.computer.switch_on();

// Usando clases con genericos mediante string
const programmer_2 = new Programmer<string>('Initial string');
console.log(programmer_2.computer.toUpperCase());