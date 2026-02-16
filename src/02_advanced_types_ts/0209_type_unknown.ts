console.log("0208 Typescript advanced types type unknown.");

/* 
Se usa el tipo unknown cuando no se conoce el tipo de dato
de dato exacto o se quiere ejecutar procedimientos diferen-
ciados según el tipo de dato de un parametro de una función
por ejemplo.
*/

function process_a(something: unknown): void {
    if(typeof something === 'string'){
        // Hacer algo cuando el argumento es tipo string
        something.toLowerCase();
    }

    if(typeof something === 'number'){
        // Hacer algo cuando el argumento es tipo  number
        something.toExponential();
    }
    
    if(something instanceof Boolean){
        // Evaluamos el tipo con el operador "instaceof"
        // Hacer algo cuando el argumento es tipo bolean
        something.valueOf();
    }

    // ... otras ramificaciones según el tipo de "something"
}

console.log(process_a);