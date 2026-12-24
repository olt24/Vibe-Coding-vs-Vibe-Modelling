/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { SimulationFormRules } from './SimulationFormRules';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Texts of the run list and the run results page (SRS ANA-1, ANA-3). Plain static code that takes
 * plain values and is transpiled by JSweet: no exceptions, no integer division, no
 * <code>String.format</code>, no streams. Every list it returns is new.
 * @class
 */
export class RunFormat {
    static PROCESS_ORDER: string[]; public static PROCESS_ORDER_$LI$(): string[] { if (RunFormat.PROCESS_ORDER == null) { RunFormat.PROCESS_ORDER = SimulationFormRules.MACHINES_$LI$(); }  return RunFormat.PROCESS_ORDER; }

    constructor() {
    }

    /**
     * "s = 20, g = 1.5, 1 machines with m ≠ 1.0": the speed, the interval and the number of
     * multipliers that are not 1.0 (compared as tenths, so rounding never makes 1.0 differ).
     * @param {number} speed
     * @param {number} interval
     * @param {number[]} multipliers
     * @return {string}
     */
    public static async summary(speed: number, interval: number, multipliers: Array<number>): Promise<string> {
        return "s = " + speed + ", g = " + SimulationFormRules.oneDecimal(interval) + ", " + await RunFormat.machinesChanged(multipliers) + " machines with m \u2260 1.0";
    }

    /**
     * How many of the multipliers are not 1.0.
     * @param {number[]} multipliers
     * @return {number}
     */
    public static async machinesChanged(multipliers: Array<number>): Promise<number> {
        let n: number = 0;
        if (multipliers != null){
            for(let i: number = 0; i < /* size */(<number>multipliers.length); i++) {{
                const m: number = /* get */multipliers[i];
                if (m == null || Math.floor(/* doubleValue */m * 10.0 + 0.5) !== 10.0){
                    n++;
                }
            };}
        }
        return n;
    }

    /**
     * The real duration in ms as "5 min 36 s", or "36 s" below one minute.
     * @param {number} ms
     * @return {string}
     */
    public static durationText(ms: number): string {
        const seconds: number = Math.floor((ms < 0 ? 0 : ms) / 1000.0);
        const minutes: number = Math.floor(seconds / 60.0);
        const rest: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>(seconds - minutes * 60.0));
        if (minutes < 1){
            return rest + " s";
        }
        return (n => n<0?Math.ceil(n):Math.floor(n))(<number>minutes) + " min " + rest + " s";
    }

    /**
     * "2026-11-25 18:50:38" from the fields of the time.
     * @param {Date} t
     * @return {string}
     */
    public static startText(t: Date): string {
        if (t == null){
            return "-";
        }
        const local: Date = RunFormat.localParts(t);
        return /* getYear */new Date(local)
.getUTCFullYear()
 + "-" + RunFormat.two(/* getMonthValue */(
new Date(local)
.getUTCMonth() + 1)
) + "-" + RunFormat.two(/* getDayOfMonth */new Date(local)
.getUTCDate()
) + " " + RunFormat.two(/* getHour */new Date(local)
.getUTCHours()
) + ":" + RunFormat.two(/* getMinute */new Date(local)
.getUTCMinutes()
) + ":" + RunFormat.two(/* getSecond */new Date(local)
.getUTCSeconds()
);
    }

    /**
     * The stored start time is a clock reading of the server, but the transpiled LocalDateTime
     * reads the fields of a date in UTC while the date was parsed as local time, which shows the
     * time shifted by the zone offset. In the browser the date is therefore shifted back first, so
     * that the fields read the same clock time as the run name. On the JVM the value is unchanged.
     * @param {Date} t
     * @return {Date}
     */
    static localParts(t: Date): Date {
        return new Date(t.getTime() - t.getTimezoneOffset() * 60000);
    }

    /*private*/ static two(value: number): string {
        return value < 10 ? "0" + value : /* valueOf */String(value).toString();
    }

    /**
     * The parameters of a run: T, s, g and the six multipliers by machine name.
     * @param {number} totalMinutes
     * @param {number} speed
     * @param {number} interval
     * @param {number[]} multipliers
     * @return {string[]}
     */
    public static async parameterLines(totalMinutes: number, speed: number, interval: number, multipliers: Array<number>): Promise<Array<string>> {
        const lines: Array<string> = <any>([]);
        /* add */(lines.push("Simulated duration T: " + totalMinutes + " minutes")>0);
        /* add */(lines.push("Speed multiplier s: " + speed)>0);
        /* add */(lines.push("Package generation interval g: " + SimulationFormRules.oneDecimal(interval) + " minutes")>0);
        for(let i: number = 0; i < RunFormat.PROCESS_ORDER_$LI$().length; i++) {{
            const m: number = multipliers != null && i < /* size */(<number>multipliers.length) && /* get */multipliers[i] != null ? /* doubleValue *//* get */multipliers[i] : 1.0;
            /* add */(lines.push(RunFormat.PROCESS_ORDER_$LI$()[i] + " multiplier m: " + SimulationFormRules.oneDecimal(m))>0);
        };}
        return lines;
    }

    /**
     * Energy per package: total divided by the generated packages, 0 if none was generated.
     * @param {number} totalEnergy
     * @param {number} generated
     * @return {number}
     */
    public static energyPerPackage(totalEnergy: number, generated: number): number {
        return generated <= 0 ? 0.0 : totalEnergy / generated;
    }

    /**
     * The stored results of Table 4.3 of a run.
     * @param {number} expected
     * @param {number} generated
     * @param {number} estimatedThroughput
     * @param {number} realThroughput
     * @param {number} estimatedTimePerPackage
     * @param {number} realTimePerPackage
     * @param {number[]} packagesPerHour
     * @param {number} totalEnergy
     * @return {string[]}
     */
    public static async resultLines(expected: number, generated: number, estimatedThroughput: number, realThroughput: number, estimatedTimePerPackage: number, realTimePerPackage: number, packagesPerHour: Array<number>, totalEnergy: number): Promise<Array<string>> {
        const lines: Array<string> = <any>([]);
        /* add */(lines.push("Expected packages: " + expected)>0);
        /* add */(lines.push("Generated packages: " + generated)>0);
        /* add */(lines.push("Estimated throughput: " + estimatedThroughput + " packages/h")>0);
        /* add */(lines.push("Real throughput: " + SimulationFormRules.oneDecimal(realThroughput) + " packages/h")>0);
        /* add */(lines.push("Estimated time per package: " + estimatedTimePerPackage + " min")>0);
        /* add */(lines.push("Real time per package: " + SimulationFormRules.oneDecimal(realTimePerPackage) + " min")>0);
        /* add */(lines.push("Packages per hour: " + await RunFormat.joined(packagesPerHour))>0);
        /* add */(lines.push("Total energy: " + SimulationFormRules.oneDecimal(totalEnergy) + " Wh")>0);
        /* add */(lines.push("Energy per package: " + SimulationFormRules.oneDecimal(RunFormat.energyPerPackage(totalEnergy, generated)) + " Wh")>0);
        return lines;
    }

    /**
     * "36, 34, 16", or "-" for no entry.
     * @param {number[]} values
     * @return {string}
     */
    public static async joined(values: Array<number>): Promise<string> {
        if (values == null || /* size */(<number>values.length) === 0){
            return "-";
        }
        let text: string = "";
        for(let i: number = 0; i < /* size */(<number>values.length); i++) {{
            text = text + (i > 0 ? ", " : "") + /* get */values[i];
        };}
        return text;
    }

    /**
     * "SortingLine01: energy 12.5 Wh, overheating 0, processed steps 86".
     * @param {string} machine
     * @param {number} energy
     * @param {number} overheating
     * @param {number} steps
     * @return {string}
     */
    public static machineLine(machine: string, energy: number, overheating: number, steps: number): string {
        return machine + ": energy " + SimulationFormRules.oneDecimal(energy) + " Wh, overheating " + overheating + ", processed steps " + steps;
    }

    /**
     * The index of the machine in process order, or the number of machines if it is unknown.
     * @param {string} machine
     * @return {number}
     */
    public static machineIndex(machine: string): number {
        for(let i: number = 0; i < RunFormat.PROCESS_ORDER_$LI$().length; i++) {{
            if (RunFormat.PROCESS_ORDER_$LI$()[i] === machine){
                return i;
            }
        };}
        return RunFormat.PROCESS_ORDER_$LI$().length;
    }

    /**
     * What the page says for results that are not stored (interpretation 17).
     * @return {string}
     */
    public static unavailableNote(): string {
        return "Completed packages, packages per colour and the average lead time are not stored for finished runs.";
    }
}
RunFormat["__class"] = "gui.RunFormat";



