console.log("0805 Typescript decorators properties.");

function UpperCase(target: any, methodName: string, propertyDescriptor: PropertyDescriptor){
    const original = propertyDescriptor.get;
    propertyDescriptor.get = function() {
        const r = original?.call(this);
        if(typeof r === "string"){
            return r.toUpperCase();
        }
        return r;
    }

    console.log(target, methodName, propertyDescriptor);
}


// Decorador de propiedades numericas
function MinSize(min: number) {
    return (target: any, propertyName: string) => {
        let value: string;
        const descriptor: PropertyDescriptor = {
            get() {
                return value
            },
            set(v: string) {
                if(v.length < min) {
                    throw new Error(`Property ${propertyName} value should less than ${min}`);
                }
                value = v;
            },
        }
        Object.defineProperty(target, propertyName, descriptor);
    }
}

class User {

    // Propiedad publica
    @MinSize(12)
    public password: string;

    constructor(public name: string, public lastname: string, password: string) {
        this.password = password;
    }

    @UpperCase
    get fullName() {
        return `${this.name} ${this.lastname}`;
    }
}

const user_1 = new User('Mike', 'Vill', '1234');
console.log(user_1);
console.log(user_1.password);