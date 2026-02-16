console.log("0203 Typescript advanced types literals.");

// Define constantes como literals para asignar ciertos 
// valores que puede tomar

// Definiendo tipo literal
type Fibo = 0 | 1 | 2 | 3 | 4 | 5;

// Asignar mediante literals solo los valores posible que
// puede tomar la constante
const nDeFibo: Fibo = 4;
console.log(nDeFibo);