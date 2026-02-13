import {Animal} from "./Animal.js";


export class Horse extends Animal {
    constructor(public name: string) {
        super(name);
    }
};
