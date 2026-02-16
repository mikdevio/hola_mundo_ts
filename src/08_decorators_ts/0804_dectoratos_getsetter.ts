console.log("0804 Typescript decorators getter and setter.");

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


class User {
    constructor(public name: string, public lastname: string) {}

    @UpperCase
    get fullName() {
        return `${this.name} ${this.lastname}`;
    }
}

const user_1 = new User('Mike', 'Vill');
console.log(user_1);
console.log(user_1.fullName);
