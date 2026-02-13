
/* Metodo de exportacion por defecto
   para importar la clase person se usa el codigo: import Person from "./modules/Person.ts";
*/
export default class Person{
    
    private _id: string

    constructor(public name: string, public lastname: string){
        this._id = Math.random().toString(16);
    }
}

/* Aún así se puede hacer en el mismo modulo exports nombrados de otro elementes
   usando la linea de codigo: import Person, {DEFAULT_PERSON} from "./modules/Person.ts";
*/
export const DEFAULT_PERSON:Person = new Person("", "");