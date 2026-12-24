/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { Random } from '@umlp/commonj2ts';

/**
 * A red or blue item processed by a run.
 * @param {number} number
 * @param {Workpiece.Colour} colour
 * @class
 */
export class Workpiece {
    /*private*/ __number: number;

    /*private*/ __colour: Workpiece.Colour;

    /**
     * The batch of MOD-1: workpieces numbered from 1, first the red and then the blue ones, shuffled with
     * the seed when the order is random.
     * @param {number} red
     * @param {number} blue
     * @param {BatchOrder} order
     * @param {number} seed
     * @return {IUMLPList}
     */
    public static async batch(red: number, blue: number, order: BatchOrder, seed: number): Promise<IUMLPList<Workpiece>> {
        const batch: IUMLPList<Workpiece> = <any>(new UMLPArrayList());
        for(let number: number = 1; number <= red + blue; number++) {{
            await batch.add((() => { let __o : any = new Workpiece(number, number <= red ? Workpiece.Colour.RED : Workpiece.Colour.BLUE); __o.__delegate = new Workpiece(number, number <= red ? Workpiece.Colour.RED : Workpiece.Colour.BLUE); return __o; })());
        };}
        if (order === BatchOrder.RANDOM){
            Collections.shuffle(batch, new Random(seed));
        }
        return /* unmodifiableList */new UMLPArrayList(batch);
    }

    constructor() {
        if (this.__number === undefined) { this.__number = 0; }
        if (this.__colour === undefined) { this.__colour = null; }
    }
}
Workpiece["__class"] = "dtps.simulation.Workpiece";


export namespace Workpiece {

    export enum Colour {
        RED, BLUE
    }
}




import { BatchOrder } from 'dtps/simulation/BatchOrder';

