import {Animal} from "./Animal.js";


export class Cat extends Animal {
    constructor(public name: string) {
        super(name);
    }
};
