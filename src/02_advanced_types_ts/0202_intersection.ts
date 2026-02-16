console.log("0202 Typescript advanced types intersection.");

// Definiendo tipos para tratar
type Audit = {
    created_at: string,
    modified_at: string,
}

type Product = {
    name: string,
}


const product: Audit & Product = {
    created_at: '',
    modified_at: '',
    name: '',
}

console.log(product);