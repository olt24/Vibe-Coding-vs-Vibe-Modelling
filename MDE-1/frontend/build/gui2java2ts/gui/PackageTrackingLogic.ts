/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Colour } from 'ftdt/Colour';
import { SimPackage } from 'ftdt/SimPackage';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The selection and the texts of the package tracking view and of the markers and the legend of
 * the schematic (SRS SIM-8, MON-2). Plain Java that is transpiled for the browser: loops instead
 * of streams, no String.format, no Comparator. Only Java code calls the static methods; the .gui
 * files go through instance helpers of the HWC classes. Every method builds fresh lists and never
 * changes the list it is given.
 * @class
 */
export class PackageTrackingLogic {
    /**
     * The marker drawn for one package in the box of its machine.
     */
    public static MARKER: string = "\u25cf";

    constructor() {
    }

    /**
     * A copy of the packages ordered by id, newest (highest id) first.
     * @param {SimPackage[]} packages
     * @return {SimPackage[]}
     */
    public static async newestFirst(packages: Array<SimPackage>): Promise<Array<SimPackage>> {
        const result: Array<SimPackage> = <any>([]);
        if (packages == null){
            return result;
        }
        for(let i: number = 0; i < /* size */(<number>packages.length); i++) {{
            const p: SimPackage = /* get */packages[i];
            let at: number = /* size */(<number>result.length);
            while((at > 0 && /* get */result[at - 1].getPackageId() < p.getPackageId())) {{
                at--;
            }};
            /* add */result.splice(at, 0, p);
        };}
        return result;
    }

    /**
     * A fresh list with the added package; the given list may already contain it (the generated
     * list of the Java side is live), then it is not added twice. The list the browser holds is a
     * copy taken at start, so the pages replace it with a fresh list on every change.
     * @param {SimPackage[]} current
     * @param {SimPackage} added
     * @return {SimPackage[]}
     */
    public static async withAdded(current: Array<SimPackage>, added: SimPackage): Promise<Array<SimPackage>> {
        const result: Array<SimPackage> = <any>([]);
        let known: boolean = false;
        if (current != null){
            for(let i: number = 0; i < /* size */(<number>current.length); i++) {{
                const p: SimPackage = /* get */current[i];
                /* add */(result.push(p)>0);
                if (p.getGemId() === added.getGemId()){
                    known = true;
                }
            };}
        }
        if (!known){
            /* add */(result.push(added)>0);
        }
        return result;
    }

    /**
     * A fresh list without the package with the given GemId.
     * @param {SimPackage[]} current
     * @param {number} gemId
     * @return {SimPackage[]}
     */
    public static async without(current: Array<SimPackage>, gemId: number): Promise<Array<SimPackage>> {
        const result: Array<SimPackage> = <any>([]);
        if (current != null){
            for(let i: number = 0; i < /* size */(<number>current.length); i++) {{
                const p: SimPackage = /* get */current[i];
                if (p.getGemId() !== gemId){
                    /* add */(result.push(p)>0);
                }
            };}
        }
        return result;
    }

    /**
     * The packages in the line (not completed) ordered by id, oldest first.
     * @param {SimPackage[]} packages
     * @return {SimPackage[]}
     */
    public static async inTheLine(packages: Array<SimPackage>): Promise<Array<SimPackage>> {
        const result: Array<SimPackage> = <any>([]);
        if (packages == null){
            return result;
        }
        for(let i: number = 0; i < /* size */(<number>packages.length); i++) {{
            const p: SimPackage = /* get */packages[i];
            if (p.isCompleted()){
                continue;
            }
            let at: number = /* size */(<number>result.length);
            while((at > 0 && /* get */result[at - 1].getPackageId() > p.getPackageId())) {{
                at--;
            }};
            /* add */result.splice(at, 0, p);
        };}
        return result;
    }

    /**
     * One marker glyph per package of the colour in the machine; empty without a run.
     * @param {string} machine
     * @param {Colour} colour
     * @param {SimPackage[]} packages
     * @param {boolean} runActive
     * @return {string}
     */
    public static async markers(machine: string, colour: Colour, packages: Array<SimPackage>, runActive: boolean): Promise<string> {
        let text: string = "";
        if (!runActive){
            return text;
        }
        const line: Array<SimPackage> = (await GemListUtil.toArraySync(await PackageTrackingLogic.inTheLine(packages)));
        for(let i: number = 0; i < /* size */(<number>line.length); i++) {{
            const p: SimPackage = /* get */line[i];
            if (p.getColour() === colour && machine != null && (machine === p.getMachineName())){
                text = text + PackageTrackingLogic.MARKER;
            }
        };}
        return text;
    }

    /**
     * The legend entries, for example {@code Package 12 (RED) in ConveyorBelt01}.
     * @param {SimPackage[]} packages
     * @param {boolean} runActive
     * @return {string[]}
     */
    public static async legendLines(packages: Array<SimPackage>, runActive: boolean): Promise<Array<string>> {
        const lines: Array<string> = <any>([]);
        if (!runActive){
            return lines;
        }
        const line: Array<SimPackage> = (await GemListUtil.toArraySync(await PackageTrackingLogic.inTheLine(packages)));
        for(let i: number = 0; i < /* size */(<number>line.length); i++) {{
            const p: SimPackage = /* get */line[i];
            /* add */(lines.push(PackageTrackingLogic.MARKER + " Package " + p.getPackageId() + " (" + /* Enum.name */Colour[p.getColour()] + ") in " + p.getMachineName())>0);
        };}
        return lines;
    }

    /**
     * For example {@code 50 %} or {@code 100 % (completed)}.
     * @param {number} percent
     * @param {boolean} completed
     * @return {string}
     */
    public static progressText(percent: number, completed: boolean): string {
        return percent + " %" + (completed ? " (completed)" : "");
    }

    /**
     * A number with one decimal, for example 12.3; values are not negative.
     * @param {number} value
     * @return {string}
     */
    public static oneDecimal(value: number): string {
        let tenths: number = Math.round(value * 10.0);
        if (tenths < 0){
            tenths = 0;
        }
        return ((n => n<0?Math.ceil(n):Math.floor(n))(tenths / 10)) + "." + (tenths % 10);
    }

    public static colourSummary(red: number, blue: number, white: number): string {
        return "Packages per colour: red " + red + ", blue " + blue + ", white " + white;
    }

    public static statisticsSummary(averageLeadTimeSeconds: number, throughputPerHour: number): string {
        return "Average lead time: " + PackageTrackingLogic.oneDecimal(averageLeadTimeSeconds) + " s, real throughput: " + PackageTrackingLogic.oneDecimal(throughputPerHour) + " packages per hour";
    }
}
PackageTrackingLogic["__class"] = "gui.PackageTrackingLogic";



