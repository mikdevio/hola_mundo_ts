

export class Animal {
    private _id: string;

    constructor(public name: string) {
        this._id = Math.random().toString(16);
    };

    say() { console.log(`${this.name} is saying...`); };

    walk() { console.log(`${this.name} is walking...`); };
}
