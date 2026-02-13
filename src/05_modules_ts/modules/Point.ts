// Modulo con clase Point para cap 05_modules_ts

export default class Point{
    constructor(public x: number, public y: number, public z: number){}
}

export const REF_POINT: Point = new Point(0, 0, 0);