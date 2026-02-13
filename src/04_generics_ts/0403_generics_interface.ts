console.log("0403 Typescript Generic interface.");

interface KeyValue<T, V> {
    key: T,
    value: V,
}

interface Product {
    id: string,
}


function fetchProduct(): KeyValue<string, Product> {
    return {
        key: "1",
        value: {
            id: 'FIDC-0001'
        }
    }
}

function fetchStock(): KeyValue<string, number> {
    return {
        key: '1',
        value: 0.1564,
    }
}

// Llamada a funciones
fetchProduct();
fetchStock();