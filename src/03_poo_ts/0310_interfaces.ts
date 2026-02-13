console.log("0310 Typescript OOP interfaces.");


// La forma mas comun de tratar extender las funcionalidades de un clase
// a otras clases es mediante herencia unsando clases y metodos abstractosl

abstract class Animal {
    abstract name: string;

    abstract walk(): void;
    abstract say(): void;
}


class Horse extends Animal {
    name: string = 'Rocinante';

    walk() {
        console.log("Horse walking...");
    }

    say() {
        console.log("horse saying...");
    }

}

class Pig extends Animal {
    name: string = 'Porcinaldo';

 walk() {
        console.log("Pig walking...");
    }

    say() {
        console.log("Pig saying...");
    }

}


const horse_1 = new Horse();
const pig_1 = new Pig();

console.log(horse_1);
console.log(pig_1);

// Otra forma es mediante interfaces

interface IAnimal {
    name: string
    walk(): void
    say(): void
}


class HorseI implements IAnimal {
    name: string = 'Rocinante';

    walk() {
        console.log("Horse walking...");
    }

    say() {
        console.log("horse saying...");
    }

}

class PigI implements IAnimal {
    name: string = 'Porcinaldo';

 walk() {
        console.log("Pig walking...");
    }

    say() {
        console.log("Pig saying...");
    }

}

class DogI implements IAnimal {
    // Implementar la interface
    name: string = 'Florentino';

 walk() {
        console.log("Dog walking...");
    }

    say() {
        console.log("Dog saying...");
    }
}


const horse_2 = new HorseI();
const pig_2 = new PigI();
const dog_2 = new DogI();

console.log(horse_2);
console.log(pig_2);
console.log(dog_2);

