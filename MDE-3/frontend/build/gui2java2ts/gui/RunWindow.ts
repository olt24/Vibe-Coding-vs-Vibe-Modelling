/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimulationRun } from 'ftdt/SimulationRun';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The window of the run list (SRS PER-5): run IDs newest first, the first n of them, and the
 * loaded runs in that order. Plain static code transpiled by JSweet: the sort is a hand-written
 * merge sort on a number array (no comparators), and every list is new.
 * @class
 */
export class RunWindow {
    /**
     * Runs shown at first and added by each "Show more" (the plan's RUN_PAGE_SIZE).
     */
    public static RUN_PAGE_SIZE: number = 50;

    constructor() {
    }

    /**
     * The IDs sorted descending, in a new list; the input is not changed.
     * @param {number[]} ids
     * @return {number[]}
     */
    public static async sortDescending(ids: Array<number>): Promise<Array<number>> {
        const n: number = ids == null ? 0 : /* size */(<number>ids.length);
        const values: number[] = (s => { let a=[]; while(s-->0) a.push(0); return a; })(n);
        for(let i: number = 0; i < n; i++) {{
            values[i] = /* doubleValue *//* get */ids[i];
        };}
        const buffer: number[] = (s => { let a=[]; while(s-->0) a.push(0); return a; })(n);
        RunWindow.mergeSortDescending(values, buffer, 0, n);
        const sorted: Array<number> = <any>([]);
        for(let i: number = 0; i < n; i++) {{
            /* add */(sorted.push((n => n<0?Math.ceil(n):Math.floor(n))(<number>values[i]))>0);
        };}
        return sorted;
    }

    /*private*/ static mergeSortDescending(a: number[], buffer: number[], from: number, to: number) {
        if (to - from < 2){
            return;
        }
        const middle: number = from + (<number>Math.floor((to - from) / 2.0)|0);
        RunWindow.mergeSortDescending(a, buffer, from, middle);
        RunWindow.mergeSortDescending(a, buffer, middle, to);
        let left: number = from;
        let right: number = middle;
        let out: number = from;
        while((left < middle && right < to)) {{
            if (a[left] >= a[right]){
                buffer[out++] = a[left++];
            } else {
                buffer[out++] = a[right++];
            }
        }};
        while((left < middle)) {{
            buffer[out++] = a[left++];
        }};
        while((right < to)) {{
            buffer[out++] = a[right++];
        }};
        for(let i: number = from; i < to; i++) {{
            a[i] = buffer[i];
        };}
    }

    /**
     * The first n IDs of the list (all if it is shorter), in a new list.
     * @param {number[]} ids
     * @param {number} n
     * @return {number[]}
     */
    public static async firstN(ids: Array<number>, n: number): Promise<Array<number>> {
        const window: Array<number> = <any>([]);
        const count: number = ids == null ? 0 : (/* size */(<number>ids.length) < n ? /* size */(<number>ids.length) : n);
        for(let i: number = 0; i < count; i++) {{
            /* add */(window.push(/* get */ids[i])>0);
        };}
        return window;
    }

    /**
     * The loaded runs in the order of the IDs; IDs without a loaded run are skipped. The IDs are
     * matched as text, because the IDs of the ID list can arrive as numbers or as strings.
     * @param {SimulationRun[]} loaded
     * @param {number[]} order
     * @return {SimulationRun[]}
     */
    public static async orderLike(loaded: Array<SimulationRun>, order: Array<number>): Promise<Array<SimulationRun>> {
        const byId: Map<string, SimulationRun> = <any>(new Map());
        if (loaded != null){
            for(let i: number = 0; i < /* size */(<number>loaded.length); i++) {{
                const run: SimulationRun = /* get */loaded[i];
                /* put */byId.set(/* valueOf */String(run.getGemId()).toString(), run);
            };}
        }
        const ordered: Array<SimulationRun> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>order.length); i++) {{
            const run: SimulationRun = /* get */byId.get(/* valueOf */String(/* get */order[i]).toString());
            if (run != null){
                /* add */(ordered.push(run)>0);
            }
        };}
        return ordered;
    }

    /**
     * Whether more runs exist than the window shows.
     * @param {number} total
     * @param {number} shown
     * @return {boolean}
     */
    public static hasMore(total: number, shown: number): boolean {
        return total > shown;
    }
}
RunWindow["__class"] = "gui.RunWindow";



