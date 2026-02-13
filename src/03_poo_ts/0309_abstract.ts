console.log("0309 Typescript OOP abstract class and methods.");

// Una clase abstracta no es instanciable y se convierte en un plano
// generico para la creacion de clases hijas instanciables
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

// Ahora definimos BasicClass como abstracta para impedir que se pueda instancia objetos de la clase
abstract class BasicClass {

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

    // Métodos abstractos: es necesaria su implementacián en las clases hijas
    abstract save(): void;  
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

    // Metodos abstractos
    save() {
        console.log("Saving product...");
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

    // Metodos abstractos
    save() {
        console.log("Saving category...");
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

// const basic_1 = new BasicClass()        // Esto esta prohibido par auna clase abstracta.

// Uso de métodos abstractos implementados
product_1.save();
category_1.save();