console.log("0502 Typescript modules TS and JS cohexistense.");

/*  Aquí se usa funciones definidas en JS dentro de un archivo
TS, para ello se debe definir los tipos del codigo JS, mediante
docstrings o mediante archivos "".d.ts" donde se definen los tipos
de los parametros y retorno de las funciones. Al final se reexporta
desde la carpeta "con_js" usando index.ts.
*/

import {hello, goodDay} from "./con_js/index.js";

hello("mike");
goodDay("mike");