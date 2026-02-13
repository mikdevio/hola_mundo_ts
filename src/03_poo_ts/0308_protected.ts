console.log("0308 Typescript OOP Protected property.");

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
    protected created_at: Date = new Date();                        // Propiedad no accesible desde contexto global
                                                                    // solo desde el contexto de las clases hijas
    constructor(
        public name: string,
        public desc: string,
        protected created_by: string,                               // Simular al caso anterior
    ){};

    getFullYear(): number {
        return this.created_at.getFullYear();
    }    

    // Método que se sobreescribira en las otras clases
    getFullDesc(): string {
        return this.name + " " + this.desc;
    }

    // Getter and Setter
    get id(): string {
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

    // Método sobreescrito 
    override getFullDesc(): string {
        const full_desc = "Product id: " + this.id + " " + this.name + " " + this.desc + " stock: " + this._stock;
        return full_desc;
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

    // Método sobreescrito 
    override getFullDesc(): string {
        const full_desc = "Category id: " + this.id + " " + this.name + " " + this.desc
        return full_desc;
    }

}

const product_1: Product = new Product('FDRC-103001', "Aerogun Toy", "Children toy", "mik");

const category_1: Category = new Category('Clothes', 'Products to sell', 'mik')

// Agregando producto_1 a category_1
category_1.addProduct(product_1);

console.log(product_1);

console.log(category_1);

console.log(product_1.getFullDesc());
console.log(category_1.getFullDesc());