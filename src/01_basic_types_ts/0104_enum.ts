console.log("0104 Typescript enums.");

// Forma no recomendable de definir constantes
const small = 's';
const medium = 'm';
const large = 'l';
const extralarge = "xl";

const _SIZES = [small, medium, large, extralarge];

console.log(_SIZES);

// Definir constantes como enums
enum Sizes{
    Small = "s",
    Medium = "m",
    Large = "l",
    Extralarge = "xl",
}

// FORMA EN LA QUE SE COMPILA UN ENUM EN JS.
// // IFEE => Inmidiate invoked function expression
// (function (Sizes) {
//     Sizes["small"] = "s";
//     Sizes["medium"] = "m";
//     Sizes["large"] = "l";
//     Sizes["extralarge"] = "xl";
// })(Sizes || (Sizes = {}));

// Uso de enums en variables
const size_1 = Sizes.Small;
const size_2 = Sizes.Extralarge;

console.log("Size 1:", size_1);
console.log("Size 2:", size_2);

// Optimizacion de codigo solo genera el valor de la constante

const enum LoadingState {Idle, Loading, Success, Error};
const estado = LoadingState.Loading;

console.log(estado);