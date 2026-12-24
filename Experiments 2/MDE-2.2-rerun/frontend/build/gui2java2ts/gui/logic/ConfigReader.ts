/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Reads an imported configuration file and checks it (SIM-9, SIM-1, I-23). Parsing is done by the
 * browser; on the JVM a subclass has to provide {@link #readEntries}. JSweet-safe.
 * @class
 */
export class ConfigReader {
    static MISSING: string = "null";

    static MAX_WHOLE: number = 2.147483647E9;

    static SLOT_KEYS: string[]; public static SLOT_KEYS_$LI$(): string[] { if (ConfigReader.SLOT_KEYS == null) { ConfigReader.SLOT_KEYS = ["sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay"]; }  return ConfigReader.SLOT_KEYS; }

    /**
     * The members of the object being read.
     */
    /*private*/ entries: string[];

    /*private*/ problem: string;

    /**
     * The members of a JSON object as key, JSON type ({@code string}, {@code number}, {@code boolean},
     * {@code null} or {@code object}) and value as text, one after the other; null if the text is not
     * a JSON object.
     * @param {string} text
     * @return {java.lang.String[]}
     */
    public readEntries(text: string): string[] {
        let value; try { value = JSON.parse(text); } catch (e) { return null; } if (value === null || typeof value !== 'object' || Array.isArray(value)) { return null; } const entries = []; for (const key of Object.keys(value)) { const member = value[key]; entries.push(key, member === null ? 'null' : typeof member, String(member)); } return entries;
    }

    public read(text: string): ImportedConfig {
        const config: ImportedConfig = new ImportedConfig();
        this.entries = this.readEntries(text);
        if (this.entries == null){
            config.problem = "The file does not hold a JSON object.";
            return config;
        }
        this.problem = "";
        config.simulationName = this.text("simulationName", config.simulationName);
        if (config.simulationName.trim().length === 0){
            this.report("simulationName is missing or blank.");
        }
        config.simulationSpeed = this.whole("simulationSpeed", config.simulationSpeed);
        if (config.simulationSpeed < 1){
            this.report("simulationSpeed must be 1 or more.");
        }
        config.allMachines = this.flag("allMachines", config.allMachines);
        config.machineKeys = this.machineKeys(this.text("machineKeys", ""), config.allMachines);
        config.errorChancePercent = this.percent("errorChancePercent", config.errorChancePercent);
        config.nonRecoverableErrorChancePercent = this.percent("nonRecoverableErrorChancePercent", config.nonRecoverableErrorChancePercent);
        config.maxRetriesPerPackage = this.whole("maxRetriesPerPackage", config.maxRetriesPerPackage);
        config.errorRecoveryTimeSec = this.whole("errorRecoveryTimeSec", config.errorRecoveryTimeSec);
        config.redPackagesCount = this.whole("redPackagesCount", config.redPackagesCount);
        config.bluePackagesCount = this.whole("bluePackagesCount", config.bluePackagesCount);
        if (config.redPackagesCount === 0 && config.bluePackagesCount === 0){
            this.report("There is no workpiece: redPackagesCount and bluePackagesCount are 0.");
        }
        if (<number>config.redPackagesCount + config.bluePackagesCount > ConfigReader.MAX_WHOLE){
            this.report("There are too many workpieces.");
        }
        config.packageOrder = this.text("packageOrder", config.packageOrder);
        if (!("COLOR_SORTED" === config.packageOrder) && !("RANDOM" === config.packageOrder)){
            this.report("packageOrder must be COLOR_SORTED or RANDOM.");
        }
        config.randomSeed = this.whole("randomSeed", config.randomSeed);
        config.verboseLog = this.flag("verboseLog", config.verboseLog);
        config.problem = this.problem;
        return config;
    }

    /**
     * Keeps the first problem found.
     * @param {string} found
     * @private
     */
    /*private*/ report(found: string) {
        if (this.problem.length === 0){
            this.problem = found;
        }
    }

    /**
     * The position of a member that is present and not null, or -1.
     * @param {string} key
     * @return {number}
     * @private
     */
    /*private*/ position(key: string): number {
        for(let i: number = 0; i + 2 < this.entries.length; i = i + 3) {{
            if (this.entries[i] === key){
                return ConfigReader.MISSING === (this.entries[i + 1]) ? -1 : i;
            }
        };}
        return -1;
    }

    /*private*/ text(key: string, missing: string): string {
        const at: number = this.position(key);
        if (at < 0){
            return missing;
        }
        if (!("string" === (this.entries[at + 1]))){
            this.report(key + " must be a text.");
            return missing;
        }
        return this.entries[at + 2];
    }

    /*private*/ flag(key: string, missing: boolean): boolean {
        const at: number = this.position(key);
        if (at < 0){
            return missing;
        }
        if (!("boolean" === (this.entries[at + 1]))){
            this.report(key + " must be true or false.");
            return missing;
        }
        return "true" === (this.entries[at + 2]);
    }

    /**
     * A whole number from 0 to 2^31 - 1.
     * @param {string} key
     * @param {number} missing
     * @return {number}
     * @private
     */
    /*private*/ whole(key: string, missing: number): number {
        const at: number = this.position(key);
        if (at < 0){
            return missing;
        }
        const value: number = "number" === (this.entries[at + 1]) ? RunForm.wholeNumber(this.entries[at + 2]) : -1;
        if (value < 0){
            this.report(key + " must be a whole number from 0 to 2147483647.");
            return missing;
        }
        return value;
    }

    /*private*/ percent(key: string, missing: number): number {
        const value: number = this.whole(key, missing);
        if (value > 100){
            this.report(key + " must not be above 100 %.");
        }
        return value;
    }

    /**
     * Checks the slot keys; a full run takes none.
     * @param {string} listed
     * @param {boolean} allMachines
     * @return {string}
     * @private
     */
    /*private*/ machineKeys(listed: string, allMachines: boolean): string {
        let keys: string = "";
        if (listed.trim().length > 0){
            const parts: string[] = StringHelper.split(listed, ",");
            for(let i: number = 0; i < parts.length; i++) {{
                const key: string = parts[i].trim();
                if (!ConfigReader.isSlotKey(key)){
                    this.report("machineKeys names the unknown machine \'" + key + "\'.");
                }
                keys = keys.length === 0 ? key : keys + "," + key;
            };}
        }
        if (!allMachines && keys.length === 0){
            this.report("A partial run needs at least one machine in machineKeys.");
        }
        return allMachines ? "" : keys;
    }

    /*private*/ static isSlotKey(key: string): boolean {
        for(let i: number = 0; i < ConfigReader.SLOT_KEYS_$LI$().length; i++) {{
            if (ConfigReader.SLOT_KEYS_$LI$()[i] === key){
                return true;
            }
        };}
        return false;
    }

    constructor() {
        if (this.entries === undefined) { this.entries = null; }
        if (this.problem === undefined) { this.problem = null; }
    }
}
ConfigReader["__class"] = "gui.logic.ConfigReader";




import { RunForm } from './RunForm';


import { ImportedConfig } from './ImportedConfig';

