console.log("0405 Typescript Generic herencia.");

class UserBase {
    constructor(public id: string){}
}

class State<T> {
    protected data: T[] = [];
    public _id: string

    constructor(){
        this._id = Math.random().toString(16);
    };

    addState(t: T): void {
        this.data.push(t);
    }

    getState(): T[] {
        return this.data;
    }

}

// Uso de clase
const state_1 = new State<UserBase>;
state_1.addState(new UserBase("FGDSJ0001"));
console.log(state_1.getState());


// Usando herencia con genericos

class StateDelete<T extends {id: string}> extends State<T> {
    delete(id:string): void{
        this.data = this.data.filter(x => x.id !==id)
        console.log(`State id: ${id} deleted`)
    };
}

const state_d_1 = new StateDelete<UserBase>;
state_d_1.addState(new UserBase('DHSDS0001'));
console.log(state_d_1);
state_d_1.delete("1");

// Pasando el genérico fijo a la clase
class StateUser extends State<UserBase> {
    resetPassword(){
        // Aquí va la lógica del método
    }
}

const userState = new StateUser();

console.log(userState._id);