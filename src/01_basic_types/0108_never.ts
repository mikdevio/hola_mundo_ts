console.log("0108 Typescript type never.");

// El tipo never se usa como tipo de retorno de 
// funciones que emitan un error
function validateData(): never {
    throw new Error("Data is minor to the limit.");
}

console.log(validateData());