console.log("0802 Typescript decorators classes.");

// Decoradores de clase con parámetros
function RouteParam(rout: string) {
    return (constructor: Function) => {
        console.log('Ejecutando el decorador en ruta.');
        constructor.prototype.route = rout;
    }
}


// Decorador de método sin parámetros
function MethodDecNoParam(target: any, methodName: string, descriptor: PropertyDescriptor){
    console.log(methodName, descriptor, target);
    const original = descriptor.value
    descriptor.value = function() {
        console.log('Antes del metodo original (decorador)');
        original();
        console.log('Despues del metodo original (decorador)');
    }
}


// Decorador de método con parámetros
function MethodDecParam(method: string) {
    return ((target: any, methodName: string, descriptor: PropertyDescriptor) => {
            console.log(methodName, descriptor, target);
            const original = descriptor.value
            descriptor.value = function(...args:any) {
                console.log(`Antes del metodo original ${method} (decorador)`);
                original.call(this, ...args);
                console.log(`Despues del metodo original ${method} (decorador)`);
            }
        }

    )
}

@RouteParam('/products')
class ProductsTwo {
    @MethodDecNoParam
    find() {
        console.log("metodo original find")
        return 'Produto';
    }

    @MethodDecParam('get')
    lookfor(name: string) {
        console.log("metodo original find " + name)
        return 'Produto';
    }
}

const product_21 = new ProductsTwo();
console.log(product_21);

product_21.find();

console.log("==========");

product_21.lookfor('Hola')

