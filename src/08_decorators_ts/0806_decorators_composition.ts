console.log("0806 Typescript decorators composition.");

function FirstDecorator(constructor: Function) {
    console.log(constructor);
    console.log('Decorator 1');
}

function SecondDecorator(constructor: Function) {
    console.log(constructor);
    console.log('Decorator 2');
}

@FirstDecorator         // DEcorador que se ejecuta segundo
@SecondDecorator        // Decorador que se ejecuta primero
class User {}

export {}