console.log("0802 Typescript decorators classes.");

/* Un decorador es una funcion que recibe otra funcion y agrega mas
   funcionalidades a la funcion original. Se coloca sobre la declaración  
   usando el simbolo @ y se le pasa otros parametros.*/

// Decoradores sin parámetros

function Route(constructor: Function) {
    console.log('Ejecutando el decorador en ruta.');
    constructor.prototype.route = '/productos';
}

@Route
class ProductsOne {
    fin() {
        return 'Produto';
    }
}

// Decoradores con parámetros
function RouteParam(rout: string) {
    return (constructor: Function) => {
        console.log('Ejecutando el decorador en ruta.');
        constructor.prototype.route = rout;
    }
}

@RouteParam('/products')
class ProductsTwo {
    fin() {
        return 'Produto';
    }
}

const product_21 = new ProductsTwo();
console.log(product_21);