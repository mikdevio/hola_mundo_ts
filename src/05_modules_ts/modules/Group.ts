
export default class Group {

    private readonly _id: string
    
    constructor(public name: string, public admin: string) {
        this._id = Math.random().toString(16);
    }

    // Getter an setter
    get id (): string {
        return this._id;
    }
}


export const DEFAULT_GROUP: Group = new  Group('Default', 'admin');
