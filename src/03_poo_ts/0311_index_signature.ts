console.log("0311 Typescript OOP index signature.");

// Cuando un objeto tiene propiedades dinamicas pero conocemos
// el tipo que tendran las variables se usa index signature

class UserDictionary {
    [id: string] : string,      // Se define un conjunto key:vales
}

// Uso de clase con index signature

let user_dictionary = new UserDictionary();
user_dictionary["1a"] = 'usuario_1';
user_dictionary["2a"] = 'usuario_1';

console.log(user_dictionary);