console.log("0208 Typescript advanced types type narrowing.");

/* Type narrowing es gestionar flujos de procesos
 en base al tipo de una variable o parametro en pro-
 cedimiento, función o clase.
*/

// Realizaremos un ejemplo con una función sencilla

function evalData(data: number | string): void {
    
    /*
     Gestionar el flujo del proceso según el tipo
     de dato se conoce como Type narrowing
    */

    if(typeof data === "number"){
        // Si data es un number hacer lo siguiente
    }

    
    if(typeof data === "string"){
        // Si data es un string hacer lo siguiente
    }
}

console.log(evalData);