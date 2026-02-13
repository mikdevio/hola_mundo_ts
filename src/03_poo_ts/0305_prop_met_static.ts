console.log("0303 Typescript OOP Static properties and methodss.");

/* Definimos una clase Person con propiedades y métodos
*/

class Person {

    public readonly id:string = Math.random().toString(16); // Propiedad autogenerada
    profession?: string;     // Propiedad opcional con operador ?
    private static team: number = 0;        // Propiedad inicializada privada estática

    // Constructor de la clase con parameter properties
    constructor(
        public name:string, 
        public exp_level:number, 
        private _health_power:number
    ){
        Person.addToTeam();     // Agregando a team Persona al instanciar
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
        this._health_power += value;
    }

    decreaseHealth(value: number): void {
        /* Decrementa nivel de salud en una cantidad definida */
        this._health_power -= value;
    }

    static addToTeam(): void {
        Person.team++;
    }

    static getTeam(): number {
        return Person.team;
    }

    // Métodos get and set
    get health_power(): number {
        return this._health_power;
    }

    set health_power(value: number) {
        this._health_power = value;
    }
}

// Usamos la clases
const person_1 = new Person("mik", 10, 100);
const person_2 = new Person("john", 13, 100);

console.log(person_1);

// Definiendo profesion
person_1.profession = "doctor";

// Modificacion de propiedades de clase con métodos
person_1.levelUp(1);
person_1.decreaseHealth(20);
person_1.levelUp(3);
person_1.increaseHealth(45);


// Agregando persona_2 a equipo
// Person.addToTeam();

console.log(person_1);
console.log(person_2);

// Cantidad de personas en equipo
console.log("Numbero de personas en equipo:", Person.getTeam());