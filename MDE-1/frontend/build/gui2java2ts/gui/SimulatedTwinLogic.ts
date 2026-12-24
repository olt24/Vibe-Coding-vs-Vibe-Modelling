/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Selection and texts for the simulated twins on the monitoring page (SRS MON-5). Plain Java that
 * is transpiled for the browser: loops instead of streams, no String.format, no Comparator. Only
 * Java code calls the static methods. Every method builds fresh lists and never changes the list it
 * is given.
 * @class
 */
export class SimulatedTwinLogic {
    constructor() {
    }

    /**
     * For example {@code RUNNING (Welding)}; the name of the state is Table 4.2's.
     * @param {string} state
     * @param {string} stateName
     * @return {string}
     */
    public static stateText(state: string, stateName: string): string {
        if (stateName == null || stateName.length === 0){
            return state;
        }
        return state + " (" + stateName + ")";
    }

    /**
     * For example {@code overload 105 %, overheating counter 1}.
     * @param {number} overloadPercent
     * @param {number} overheatingCounter
     * @return {string}
     */
    public static summaryText(overloadPercent: number, overheatingCounter: number): string {
        return "overload " + overloadPercent + " %, overheating counter " + overheatingCounter;
    }

    /**
     * The newest samples of the machine in creation order, at most {@code limit}.
     * @param {string} machine
     * @param {SimulatedActivitySample[]} samples
     * @param {number} limit
     * @return {SimulatedActivitySample[]}
     */
    public static async newest(machine: string, samples: Array<SimulatedActivitySample>, limit: number): Promise<Array<SimulatedActivitySample>> {
        const own: Array<SimulatedActivitySample> = <any>([]);
        if (machine == null || samples == null){
            return own;
        }
        for(let i: number = 0; i < /* size */(<number>samples.length); i++) {{
            const sample: SimulatedActivitySample = /* get */samples[i];
            if (sample == null || !(machine === sample.getMachineName()) || sample.getTimestamp() == null){
                continue;
            }
            let at: number = /* size */(<number>own.length);
            while((at > 0 && /* get */own[at - 1].getGemId() > sample.getGemId())) {{
                at--;
            }};
            /* add */own.splice(at, 0, sample);
        };}
        while((/* size */(<number>own.length) > limit)) {{
            /* remove */own.splice(0, 1)[0];
        }};
        return own;
    }

    /**
     * The 0/1 pattern of the newest samples; only a change of it redraws the chart.
     * @param {string} machine
     * @param {SimulatedActivitySample[]} samples
     * @return {string}
     */
    public static async pattern(machine: string, samples: Array<SimulatedActivitySample>): Promise<string> {
        const own: Array<SimulatedActivitySample> = (await GemListUtil.toArraySync(await SimulatedTwinLogic.newest(machine, samples, 60)));
        const text: { str: string, toString: Function } = { str: "", toString: function() { return this.str; } };
        for(let i: number = 0; i < /* size */(<number>own.length); i++) {{
            /* append */(sb => { sb.str += <any>/* get */own[i].isRunning() ? '1' : '0'; return sb; })(text);
        };}
        return /* toString */text.str;
    }

    /**
     * A fresh list with the added sample, not twice if the list already contains it.
     * @param {SimulatedActivitySample[]} current
     * @param {SimulatedActivitySample} added
     * @return {SimulatedActivitySample[]}
     */
    public static async withAdded(current: Array<SimulatedActivitySample>, added: SimulatedActivitySample): Promise<Array<SimulatedActivitySample>> {
        const result: Array<SimulatedActivitySample> = <any>([]);
        let known: boolean = false;
        for(let i: number = 0; current != null && i < /* size */(<number>current.length); i++) {{
            /* add */(result.push(/* get */current[i])>0);
            if (/* get */current[i].getGemId() === added.getGemId()){
                known = true;
            }
        };}
        if (!known){
            /* add */(result.push(added)>0);
        }
        return result;
    }

    /**
     * A fresh list without the sample with the given GemId.
     * @param {SimulatedActivitySample[]} current
     * @param {number} gemId
     * @return {SimulatedActivitySample[]}
     */
    public static async without(current: Array<SimulatedActivitySample>, gemId: number): Promise<Array<SimulatedActivitySample>> {
        const result: Array<SimulatedActivitySample> = <any>([]);
        for(let i: number = 0; current != null && i < /* size */(<number>current.length); i++) {{
            if (/* get */current[i].getGemId() !== gemId){
                /* add */(result.push(/* get */current[i])>0);
            }
        };}
        return result;
    }
}
SimulatedTwinLogic["__class"] = "gui.SimulatedTwinLogic";



