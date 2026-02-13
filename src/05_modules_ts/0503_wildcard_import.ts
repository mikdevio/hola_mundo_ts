console.log("0502 Typescript modules wildcard imports.");
// Modo normal de importación
// import Group, {DEFAULT_GROUP} from "./modules/Group.js";
// import Point, { REF_POINT } from "./modules/Point.js";

// const point_1: Point = new Point(1, 1, 1);
// const group_1: Group = new Group('Group_A', 'Marcus');

// console.log(point_1);
// console.log(DEFAULT_GROUP.id);


// importación con wildcards gm y pm (comodín o pseudo nombre)
import * as gm from "./modules/Group.js";
import * as pm from "./modules/Point.js";

const point_1: pm.default = new pm.default(1, 1, 1);
const group_1: gm.default = new gm.default('Group_1', 'Marcus');

console.log(point_1);
console.log(group_1);

// Otro ejemplo de reexporting
import {Animal, Cat, Dog, Horse} from "./modules/Animal/index.js"

console.log(Animal, Cat, Dog, Horse);