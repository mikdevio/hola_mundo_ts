console.log("0101 Typescript tipos.");

// Tipo string
let msg: string = 'Hello, world.';

msg = "mesaje secundario";

console.log(msg);
console.log(typeof []);

/* Tipos 
Número (number)
string
boolean
null
undefined
object
function

Tipos de TS
any <= No usarlo!!!
unkknown
never
arrays
tuplas
Enums

Tipos inferidos
*/

let extincionDinosaurios: number = 76_000_000;
let dinosaurioFavorito: string = "T-Rex";
let extinsion: boolean = true;

function computerA(config: any){
    return config;
};

console.log(extincionDinosaurios, dinosaurioFavorito, extinsion);
console.log(computerA);