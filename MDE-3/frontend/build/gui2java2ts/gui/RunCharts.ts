/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Figures of the charts and of the machine table of the run results page (SRS ANA-4, ANA-5).
 * Plain static code without framework types, so it is JSweet-safe and tested on the JVM.
 * @class
 */
export class RunCharts {
    /**
     * Up to this configured duration the energy series is per minute, above it per hour.
     */
    public static MINUTE_SERIES_LIMIT: number = 300;

    constructor() {
    }

    /**
     * The share of each machine in the total energy in percent, rounded to one decimal so that the
     * shares sum to exactly 100.0 (largest remainder); all 0 if the energies sum to 0.
     * @param {number[]} energies
     * @return {number[]}
     */
    public static async shares(energies: Array<number>): Promise<Array<number>> {
        const n: number = /* size */(<number>energies.length);
        let total: number = 0.0;
        for(let i: number = 0; i < n; i++) {{
            total = total + /* get */energies[i];
        };}
        const result: Array<number> = <any>([]);
        if (total <= 0.0){
            for(let i: number = 0; i < n; i++) {{
                /* add */(result.push(0.0)>0);
            };}
            return result;
        }
        const tenths: number[] = (s => { let a=[]; while(s-->0) a.push(0); return a; })(n);
        const rest: number[] = (s => { let a=[]; while(s-->0) a.push(0); return a; })(n);
        let assigned: number = 0;
        for(let i: number = 0; i < n; i++) {{
            const exact: number = /* get */energies[i] / total * 1000.0;
            tenths[i] = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(exact));
            rest[i] = exact - tenths[i];
            assigned = assigned + tenths[i];
        };}
        let missing: number = 1000 - assigned;
        while((missing > 0)) {{
            let best: number = 0;
            for(let i: number = 1; i < n; i++) {{
                if (rest[i] > rest[best]){
                    best = i;
                }
            };}
            tenths[best] = tenths[best] + 1;
            rest[best] = -1.0;
            missing--;
        }};
        for(let i: number = 0; i < n; i++) {{
            /* add */(result.push(tenths[i] / 10.0)>0);
        };}
        return result;
    }

    /**
     * Energy per generated package, 0 if no package was generated.
     * @param {number} energy
     * @param {number} generated
     * @return {number}
     */
    public static energyPerPackage(energy: number, generated: number): number {
        return generated <= 0 ? 0.0 : energy / generated;
    }

    /**
     * The highest overheating counter, 0 for no machine.
     * @param {number[]} counters
     * @return {number}
     */
    public static async maxOverheating(counters: Array<number>): Promise<number> {
        let max: number = 0;
        for(let i: number = 0; i < /* size */(<number>counters.length); i++) {{
            if (/* get */counters[i] > max){
                max = /* get */counters[i];
            }
        };}
        return max;
    }

    /**
     * All machines tied at the maximum, in the given order; none if the maximum is 0.
     * @param {string[]} names
     * @param {number[]} counters
     * @return {string[]}
     */
    public static async mostOverheating(names: Array<string>, counters: Array<number>): Promise<Array<string>> {
        const result: Array<string> = <any>([]);
        const max: number = await RunCharts.maxOverheating(counters);
        if (max <= 0){
            return result;
        }
        for(let i: number = 0; i < /* size */(<number>names.length) && i < /* size */(<number>counters.length); i++) {{
            if (/* get */counters[i] === max){
                /* add */(result.push(/* get */names[i])>0);
            }
        };}
        return result;
    }

    /**
     * The line below the table.
     * @param {string[]} names
     * @param {number[]} counters
     * @return {string}
     */
    public static async mostOverheatingText(names: Array<string>, counters: Array<number>): Promise<string> {
        const most: Array<string> = (await GemListUtil.toArraySync(await RunCharts.mostOverheating(names, counters)));
        if (/* size */(<number>most.length) === 0){
            return "No machine overheated in this run.";
        }
        let joined: string = "";
        for(let i: number = 0; i < /* size */(<number>most.length); i++) {{
            joined = joined + (i > 0 ? ", " : "") + /* get */most[i];
        };}
        return (/* size */(<number>most.length) === 1 ? "Most overheating events: " : "Most overheating events (tied): ") + joined + " (" + await RunCharts.maxOverheating(counters) + ")";
    }

    /**
     * "h0", "h1", ... one per stored hour.
     * @param {number} count
     * @return {string[]}
     */
    public static async hourLabels(count: number): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        for(let i: number = 0; i < count; i++) {{
            /* add */(labels.push("h" + i)>0);
        };}
        return labels;
    }

    /**
     * "1", "2", ... one per entry of the energy series (minutes or hours, see unit).
     * @param {number} count
     * @return {string[]}
     */
    public static async energyLabels(count: number): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        for(let i: number = 0; i < count; i++) {{
            /* add */(labels.push(/* valueOf */String(i + 1).toString())>0);
        };}
        return labels;
    }

    /**
     * The unit of the energy series for the configured duration in minutes.
     * @param {number} totalMinutes
     * @return {string}
     */
    public static energyUnit(totalMinutes: number): string {
        return totalMinutes <= RunCharts.MINUTE_SERIES_LIMIT ? "min" : "h";
    }

    /**
     * The title of the energy chart, naming the unit of its x axis.
     * @param {number} totalMinutes
     * @return {string}
     */
    public static energyTitle(totalMinutes: number): string {
        return "Energy over simulated time (Wh per " + (totalMinutes <= RunCharts.MINUTE_SERIES_LIMIT ? "minute" : "hour") + ")";
    }

    /**
     * Cells of one table row: machine, energy, share, energy per package, overheating.
     * @param {string} machine
     * @param {number} energy
     * @param {number} share
     * @param {number} energyPerPackage
     * @param {number} overheating
     * @return {string[]}
     */
    public static async tableRow(machine: string, energy: number, share: number, energyPerPackage: number, overheating: number): Promise<Array<string>> {
        const cells: Array<string> = <any>([]);
        /* add */(cells.push(machine)>0);
        /* add */(cells.push(SimulationFormRules.oneDecimal(energy))>0);
        /* add */(cells.push(SimulationFormRules.oneDecimal(share))>0);
        /* add */(cells.push(SimulationFormRules.oneDecimal(energyPerPackage))>0);
        /* add */(cells.push(/* valueOf */String(overheating).toString())>0);
        return cells;
    }

    /**
     * The header cells of the machine table.
     * @return {string[]}
     */
    public static async tableHeader(): Promise<Array<string>> {
        const cells: Array<string> = <any>([]);
        /* add */(cells.push("Machine")>0);
        /* add */(cells.push("Energy (Wh)")>0);
        /* add */(cells.push("Share (%)")>0);
        /* add */(cells.push("Energy per package (Wh)")>0);
        /* add */(cells.push("Overheating events")>0);
        return cells;
    }
}
RunCharts["__class"] = "gui.RunCharts";




import { SimulationFormRules } from './SimulationFormRules';

