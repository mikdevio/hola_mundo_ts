console.log("0303 Typescript OOP Static herencia.");

/*
    Vamos a modelar un negocio de fabricacion usando POO y herencia. Así:

    Producto
    + name
    + desc
    + created_at
    + created_by
    + sku
    - stock


    Category
    + name
    + desc
    + created_at
    + created_by
*/

// Clase padre con propiedades y métodos comunes
class BasicClass {

    private readonly _id: string = Math.random().toString(16);
    public created_at: Date = new Date();

    constructor(
        public name: string,
        public desc: string,
        public created_by: string,
    ){};

    getFullYear(): number {
        return this.created_at.getFullYear();
    }

    // Getter and setter
    get id() {
        return this._id;
    }
}


class Product extends BasicClass {
    // Definicion de clase
    private _stock: number = 0;

    constructor(
        public sku: string,
        name: string,
        desc: string,
        created_by: string,

    ){
        super(name, desc, created_by);
    }

    changeStock(value: number) {
        this._stock += value;
    }

    // Getter and setter
    get stock(): number {
        return this._stock;
    }

    set stock(value: number) {
        this._stock = value;
    }
}

class Category extends BasicClass {
    // Definicion de clase
    public products: Array<Product> = [];

    constructor(
        name: string,
        desc: string,
        created_by: string,
    ) {
        super(name, desc, created_by);
    }

    addProduct(product: Product): void {
        this.products.push(product);
    }

}

const product_1: Product = new Product('FDRC-103001', "Aerogun Toy", "Children toy", "mik");

const category_1: Category = new Category('Clothes', 'Products to sell', 'mik')

// Agregando producto_1 a category_1
category_1.addProduct(product_1);

console.log(product_1);

console.log(category_1);