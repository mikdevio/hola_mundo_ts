import {Animal} from "./Animal.js";


export class Dog extends Animal {
    constructor(public name: string) {
        super(name);
    }
};
