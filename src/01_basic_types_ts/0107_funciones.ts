console.log("0107 Typescript funciones.");

// Arrow functions
const fn_1: () => number = () => {
    // Here some actions take place.
    return 2;
}

// Normal functions
function fn_2() {
    // Here some actions take place.
    return ;
}

// Definition arrow functions with arguments
// after the function name goes the type definition
// with the type of return value
const fn_3: (a: number) => number = (age: number) => {
    return 2*age;
}

const FUNC = [fn_1, fn_2, fn_3];
console.log(FUNC);

// Normal functions with parameters
function validateAge(age: number): string {
    if(age > 17)
        return "You can login";

    return "You can't login";
}

let ans: string = "";

ans = validateAge(12);
console.log(ans);