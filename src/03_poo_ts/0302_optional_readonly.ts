console.log("0302 Typescript OOP optional and readonly.");

// Definimos una clase Person con propiedades y métodos

class Person {
    // Propiedades públicas
    readonly id: number     // Propiedad de solo lectura (inmutable)
    name: string
    exp_level: number
    health_power: number
    profession?: string     // Propiedad opcional con operador ?

    // Constructor de la clase

    constructor(id:number, name:string, exp_level:number, health_power:number){
        this.id = id;
        this.name = name;
        this.exp_level = exp_level;
        this.health_power = health_power;
    }

    // Métodos de clase (métodos públicos)
    levelUp(value: number): void {
        /* Incremeneta el nivel en 1*/ 
        this.exp_level += value;
    }

    levelDown(value: number): void {
        /* Decrementa el nivel en 1 */
        this.exp_level -= value;
    }

    increaseHealth(value: number): void {
        /* Incrementa nivel de salud en una cantidad definida */
        this.health_power += value;
    }

    decreaseHealth(value: number): void {
        /* Decrementa nivel de salud en una cantidad definida */
        this.health_power -= value;
    }
    
}

// Usamos la clases
const person_1 = new Person(1, "mik", 10, 100);
console.log(person_1);

// Modificacion de propiedades de clase con métodos
person_1.levelUp(1);
person_1.decreaseHealth(20);
person_1.levelUp(3);
person_1.increaseHealth(45);

// Intentando modificar una propiedad solo lectura
// try {
//     person_1.id = 12;
// } catch (error) {
//     console.log(error);}

console.log(person_1);