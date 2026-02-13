console.log("0204 Typescript advanced types nullables.");

// Funcion que aepta argumentos de dos tipos string, null y undefined
function toNumber(s: string | null | undefined): number {
    if(!s)
        return 0;
    return parseInt(s);
}

const n_1 = toNumber(null);
const n_2 = toNumber('4');
console.log('Parse nullable (null):', n_1);
console.log('Parse nullable (4):', n_2);