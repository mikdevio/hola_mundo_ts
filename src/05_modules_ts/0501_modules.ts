import Point, {REF_POINT} from './modules/Point.js'
import Group from './modules/Group.js';

console.log("0501 Typescript modules intro.\n");


const point_1:Point = new Point(1, 2, 5);

const group_1:Group = new Group(Math.random().toString(16), 'Marcus');

console.log(point_1);
console.log(group_1);
console.log(REF_POINT);