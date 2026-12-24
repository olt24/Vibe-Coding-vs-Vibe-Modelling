/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Colour } from 'ftdt/Colour';
import { SimPackage } from 'ftdt/SimPackage';
import { StringHelper } from '@umlp/commonj2ts';
import { SimulationFormRules } from './SimulationFormRules';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Texts and orderings for the package display (SRS SIM-8, MON-2): the tracking table, the
 * markers in the schematic and the legend. Plain static code transpiled by JSweet: no streams,
 * no comparators, enums are printed by hand because transpiled enums print as numbers. Every
 * list it returns is new and never mutated afterwards.
 * @class
 */
export class PackageRules {
    /**
     * Machine names in process order (SRS Table 1.2).
     */
    static PROCESS_ORDER: string[]; public static PROCESS_ORDER_$LI$(): string[] { if (PackageRules.PROCESS_ORDER == null) { PackageRules.PROCESS_ORDER = SimulationFormRules.MACHINES_$LI$(); }  return PackageRules.PROCESS_ORDER; }

    constructor() {
    }

    /**
     * "RED", "BLUE", "WHITE" or "NONE".
     * @param {Colour} colour
     * @return {string}
     */
    public static colourText(colour: Colour): string {
        if (colour === Colour.RED){
            return "RED";
        }
        if (colour === Colour.BLUE){
            return "BLUE";
        }
        if (colour === Colour.WHITE){
            return "WHITE";
        }
        return "NONE";
    }

    /**
     * "67 %".
     * @param {number} percent
     * @return {string}
     */
    public static progressText(percent: number): string {
        return percent + " %";
    }

    /**
     * "#12".
     * @param {SimPackage} p
     * @return {string}
     */
    public static markerLabel(p: SimPackage): string {
        return "#" + p.getPackageId();
    }

    /**
     * A fresh list of the packages with the highest ID first.
     * @param {SimPackage[]} packages
     * @return {SimPackage[]}
     */
    public static async newestFirst(packages: Array<SimPackage>): Promise<Array<SimPackage>> {
        const sorted: Array<SimPackage> = <any>([]);
        if (packages == null){
            return sorted;
        }
        for(let i: number = 0; i < /* size */(<number>packages.length); i++) {{
            const p: SimPackage = /* get */packages[i];
            const id: number = p.getPackageId();
            let at: number = 0;
            while((at < /* size */(<number>sorted.length) && /* get */sorted[at].getPackageId() > id)) {{
                at++;
            }};
            /* add */sorted.splice(at, 0, p);
        };}
        return sorted;
    }

    /**
     * The package in the line that a machine holds, or null; completed packages are not in the line.
     * @param {SimPackage[]} packages
     * @param {string} machine
     * @return {SimPackage}
     */
    public static async inMachine(packages: Array<SimPackage>, machine: string): Promise<SimPackage> {
        if (packages == null){
            return null;
        }
        let found: SimPackage = null;
        for(let i: number = 0; i < /* size */(<number>packages.length); i++) {{
            const p: SimPackage = /* get */packages[i];
            if (!PackageRules.isCompleted(p) && (machine === p.getMachineName())){
                if (found == null || p.getPackageId() > found.getPackageId()){
                    found = p;
                }
            }
        };}
        return found;
    }

    /**
     * One legend line per package in the line, in process order of the machine holding it:
     * "Package 12 (RED) in VacuumGripper02".
     * @param {SimPackage[]} packages
     * @return {string[]}
     */
    public static async legendLines(packages: Array<SimPackage>): Promise<Array<string>> {
        const lines: Array<string> = <any>([]);
        for(let m: number = 0; m < PackageRules.PROCESS_ORDER_$LI$().length; m++) {{
            const p: SimPackage = await PackageRules.inMachine(packages, PackageRules.PROCESS_ORDER_$LI$()[m]);
            if (p != null){
                /* add */(lines.push("Package " + p.getPackageId() + " (" + PackageRules.colourText(p.getColour()) + ") in " + PackageRules.PROCESS_ORDER_$LI$()[m])>0);
            }
        };}
        return lines;
    }

    /**
     * The average lead time as "173.3 s".
     * @param {number} seconds
     * @return {string}
     */
    public static leadTimeText(seconds: number): string {
        return SimulationFormRules.oneDecimal(seconds < 0 ? 0 : seconds) + " s";
    }

    /**
     * The real throughput as "36.0 packages/h".
     * @param {number} perHour
     * @return {string}
     */
    public static throughputText(perHour: number): string {
        return SimulationFormRules.oneDecimal(perHour < 0 ? 0 : perHour) + " packages/h";
    }

    /*private*/ static isCompleted(p: SimPackage): boolean {
        const completed: boolean = p.isCompleted();
        return completed != null && completed;
    }
}
PackageRules["__class"] = "gui.PackageRules";



