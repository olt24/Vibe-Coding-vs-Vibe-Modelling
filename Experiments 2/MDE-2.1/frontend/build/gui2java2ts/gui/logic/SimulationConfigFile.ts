/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimConfig } from 'dtps/SimConfig';
import { Simulation } from 'dtps/Simulation';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';
import { SimPackageOrder } from 'dtps/SimPackageOrder';

/**
 * The configuration file of a run (SRS SIM-8, SIM-9; Interpretations I-22 and I-23): the text
 * an export writes and the reading of a file that starts a run. Plain Java that also runs in
 * the browser. A file's text is parsed by the browser's JSON.parse ({@link JsonFlat}); this
 * class works on its result, a flat list of triples (key, kind, text) with the kinds
 * {@code s} text, {@code n} number, {@code b} true or false, {@code null} and {@code o} for
 * an array or an object.
 * @class
 */
export class SimulationConfigFile {
    /**
     * The keys of SRS Table 3.3, in the order of the table.
     */
    public static KEYS: string[]; public static KEYS_$LI$(): string[] { if (SimulationConfigFile.KEYS == null) { SimulationConfigFile.KEYS = ["simulationName", "simulationSpeed", "allMachines", "machineKeys", "errorChancePercent", "nonRecoverableErrorChancePercent", "maxRetriesPerPackage", "errorRecoveryTimeSec", "redPackagesCount", "bluePackagesCount", "packageOrder", "randomSeed", "verboseLog"]; }  return SimulationConfigFile.KEYS; }

    /**
     * A text that is longer cannot be a configuration; it is refused without being read.
     */
    public static MAX_FILE_LENGTH: number = 100000;

    static FORBIDDEN_IN_FILE_NAMES: string = "\\/:*?\"<>|";

    /**
     * The file name of an export: the run's name with each of {@code \ / : * ? " < > |} replaced by _.
     * @param {Simulation} run
     * @return {string}
     */
    public static fileName(run: Simulation): string {
        const name: string = run == null || run.getName() == null ? "" : run.getName();
        let safe: string = "";
        for(let i: number = 0; i < name.length; i++) {{
            const c: string = name.substring(i, i + 1);
            safe = safe + (SimulationConfigFile.FORBIDDEN_IN_FILE_NAMES.indexOf(c) >= 0 ? "_" : c);
        };}
        return safe + ".json";
    }

    /**
     * The configuration of a run as the text of the file: the 13 keys in order, the values of the
     * run (chances as whole percentages, the recovery time in seconds, the seed that was used).
     * @param {Simulation} run
     * @return {string}
     */
    public static async exportText(run: Simulation): Promise<string> {
        if (run == null || !await run.getConfigGem().isPresent()){
            return "";
        }
        const config: SimConfig = await run.getConfig();
        let text: string = "{\n";
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[0], SimulationConfigFile.quote(run.getName()), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[1], "" + config.getSpeedModifier(), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[2], "" + run.isFullSimulation(), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[3], SimulationConfigFile.quote(run.getMachineKeys()), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[4], "" + Math.round(config.getErrorChance() * 100), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[5], "" + Math.round(config.getNonRecoverableErrorChance() * 100), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[6], "" + config.getMaxRetriesPerPackage(), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[7], "" + (<number>((n => n<0?Math.ceil(n):Math.floor(n))(config.getErrorRecoveryTimeMs() / 1000))|0), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[8], "" + config.getRedPackagesCount(), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[9], "" + config.getBluePackagesCount(), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[10], SimulationConfigFile.quote("" + /* Enum.name */SimPackageOrder[config.getPackageOrder()]), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[11], "" + config.getRandomSeed(), false);
        text = text + SimulationConfigFile.line(SimulationConfigFile.KEYS_$LI$()[12], "" + config.isVerboseLog(), true);
        return text + "}\n";
    }

    /*private*/ static line(key: string, value: string, last: boolean): string {
        return "  \"" + key + "\": " + value + (last ? "\n" : ",\n");
    }

    /**
     * A text as a JSON string. Backslash, quote, tab, line feed and carriage return are escaped;
     * any other control character becomes a space, so that the file is valid JSON for any name.
     * @param {string} text
     * @return {string}
     */
    static quote(text: string): string {
        const safe: string = text == null ? "" : text;
        let quoted: string = "\"";
        for(let i: number = 0; i < safe.length; i++) {{
            const c: string = safe.substring(i, i + 1);
            if (c === ("\\")){
                quoted = quoted + "\\\\";
            } else if (c === ("\"")){
                quoted = quoted + "\\\"";
            } else if (c === ("\n")){
                quoted = quoted + "\\n";
            } else if (c === ("\r")){
                quoted = quoted + "\\r";
            } else if (c === ("\t")){
                quoted = quoted + "\\t";
            } else if (/* compareTo */c.localeCompare(" ") < 0){
                quoted = quoted + " ";
            } else {
                quoted = quoted + c;
            }
        };}
        return quoted + "\"";
    }

    /**
     * Reads a parsed file. {@code flat} is null when the text is not a JSON object. A missing or
     * null key takes its default, a key that is not among the 13 is ignored, and anything that no
     * run can have is a message; the first message of a key names it.
     * @param {java.lang.String[]} flat
     * @return {ImportedConfig}
     */
    public static async read(flat: string[]): Promise<ImportedConfig> {
        const config: ImportedConfig = new ImportedConfig();
        if (flat == null){
            /* add */(config.messages.push("The file is not a JSON object.")>0);
            return config;
        }
        const messages: Array<string> = config.messages;
        const name: string = await SimulationConfigFile.text(flat, SimulationConfigFile.KEYS_$LI$()[0], messages);
        config.simulationName = name == null ? "" : name;
        if (name != null && name.trim().length === 0 || name == null && !SimulationConfigFile.present(flat, SimulationConfigFile.KEYS_$LI$()[0])){
            /* add */(messages.push("The name is blank.")>0);
        }
        const speed: number = await SimulationConfigFile.whole(flat, SimulationConfigFile.KEYS_$LI$()[1], 0, 1, SimulationForm.MAX_VALUE, "a whole number of at least 1", messages);
        config.simulationSpeed = (<number>speed|0);
        const all: boolean = await SimulationConfigFile.flag(flat, SimulationConfigFile.KEYS_$LI$()[2], messages);
        config.allMachines = all;
        const keys: string = await SimulationConfigFile.text(flat, SimulationConfigFile.KEYS_$LI$()[3], messages);
        config.machineKeys = all ? "" : await SimulationConfigFile.machineKeys(keys == null ? "" : keys, messages);
        config.errorChancePercent = (<number>await SimulationConfigFile.percent(flat, SimulationConfigFile.KEYS_$LI$()[4], messages)|0);
        config.nonRecoverableErrorChancePercent = (<number>await SimulationConfigFile.percent(flat, SimulationConfigFile.KEYS_$LI$()[5], messages)|0);
        config.maxRetriesPerPackage = (<number>await SimulationConfigFile.count(flat, SimulationConfigFile.KEYS_$LI$()[6], 2, messages)|0);
        config.errorRecoveryTimeSec = (<number>await SimulationConfigFile.count(flat, SimulationConfigFile.KEYS_$LI$()[7], 0, messages)|0);
        const red: number = await SimulationConfigFile.count(flat, SimulationConfigFile.KEYS_$LI$()[8], 1, messages);
        const blue: number = await SimulationConfigFile.count(flat, SimulationConfigFile.KEYS_$LI$()[9], 1, messages);
        config.redPackagesCount = (<number>red|0);
        config.bluePackagesCount = (<number>blue|0);
        if (red === 0 && blue === 0){
            /* add */(messages.push("No workpiece: the redPackagesCount and bluePackagesCount are both 0.")>0);
        }
        let order: string = await SimulationConfigFile.text(flat, SimulationConfigFile.KEYS_$LI$()[10], messages);
        if (order == null){
            order = SimulationConfigFile.present(flat, SimulationConfigFile.KEYS_$LI$()[10]) ? "" : SimulationForm.COLOR_SORTED;
        }
        if (!(order === SimulationForm.COLOR_SORTED) && !(order === SimulationForm.RANDOM)){
            /* add */(messages.push("The " + SimulationConfigFile.KEYS_$LI$()[10] + " must be " + SimulationForm.COLOR_SORTED + " or " + SimulationForm.RANDOM + ".")>0);
        }
        config.packageOrder = order;
        config.randomSeed = (<number>await SimulationConfigFile.count(flat, SimulationConfigFile.KEYS_$LI$()[11], 0, messages)|0);
        config.verboseLog = await SimulationConfigFile.flag(flat, SimulationConfigFile.KEYS_$LI$()[12], messages);
        return config;
    }

    /**
     * The index of a key's triple in the flat list, or -1; a key that is null counts as missing.
     * @param {java.lang.String[]} flat
     * @param {string} key
     * @return {number}
     * @private
     */
    /*private*/ static find(flat: string[], key: string): number {
        for(let i: number = 0; i + 2 < flat.length; i += 3) {{
            if (flat[i] === key){
                return flat[i + 1] === ("null") ? -1 : i;
            }
        };}
        return -1;
    }

    /**
     * Whether the key is in the file with a value other than null.
     * @param {java.lang.String[]} flat
     * @param {string} key
     * @return {boolean}
     * @private
     */
    /*private*/ static present(flat: string[], key: string): boolean {
        return SimulationConfigFile.find(flat, key) >= 0;
    }

    /**
     * The text of a string key, or null if it is missing or not a string (the latter with a message).
     * @param {java.lang.String[]} flat
     * @param {string} key
     * @param {string[]} messages
     * @return {string}
     * @private
     */
    /*private*/ static async text(flat: string[], key: string, messages: Array<string>): Promise<string> {
        const at: number = SimulationConfigFile.find(flat, key);
        if (at < 0){
            return null;
        }
        if (!(flat[at + 1] === ("s"))){
            /* add */(messages.push("The " + key + " must be text.")>0);
            return null;
        }
        return flat[at + 2];
    }

    /*private*/ static async flag(flat: string[], key: string, messages: Array<string>): Promise<boolean> {
        const at: number = SimulationConfigFile.find(flat, key);
        if (at < 0){
            return false;
        }
        if (!(flat[at + 1] === ("b"))){
            /* add */(messages.push("The " + key + " must be true or false.")>0);
            return false;
        }
        return flat[at + 2] === ("true");
    }

    /**
     * A whole number of a key in a range; the default if missing. A message if it is not one.
     * @param {java.lang.String[]} flat
     * @param {string} key
     * @param {number} missing
     * @param {number} from
     * @param {number} to
     * @param {string} wanted
     * @param {string[]} messages
     * @return {number}
     * @private
     */
    /*private*/ static async whole(flat: string[], key: string, missing: number, from: number, to: number, wanted: string, messages: Array<string>): Promise<number> {
        const at: number = SimulationConfigFile.find(flat, key);
        if (at < 0){
            if (missing < from){
                /* add */(messages.push("The " + key + " must be " + wanted + ".")>0);
            }
            return missing;
        }
        const value: number = flat[at + 1] === ("n") ? SimulationForm.parseWhole(flat[at + 2]) : -1;
        if (value < from || value > to){
            /* add */(messages.push("The " + key + " must be " + wanted + ".")>0);
            return missing;
        }
        return value;
    }

    /*private*/ static async count(flat: string[], key: string, missing: number, messages: Array<string>): Promise<number> {
        return await SimulationConfigFile.whole(flat, key, missing, 0, SimulationForm.MAX_VALUE, "a whole number from 0 to " + SimulationForm.MAX_VALUE, messages);
    }

    /**
     * A percentage; above 100 is its own message.
     * @param {java.lang.String[]} flat
     * @param {string} key
     * @param {string[]} messages
     * @return {number}
     * @private
     */
    /*private*/ static async percent(flat: string[], key: string, messages: Array<string>): Promise<number> {
        const at: number = SimulationConfigFile.find(flat, key);
        if (at >= 0 && (flat[at + 1] === ("n")) && SimulationForm.parseWhole(flat[at + 2]) > 100){
            /* add */(messages.push("The " + key + " is above 100 %.")>0);
            return 0;
        }
        return await SimulationConfigFile.whole(flat, key, 0, 0, 100, "a whole number from 0 to 100 %", messages);
    }

    /**
     * The keys of a partial run: split on commas, each one a slot key, sent in line order and each once.
     * A message for a key that is none or when no machine is chosen.
     * @param {string} keys
     * @param {string[]} messages
     * @return {string}
     * @private
     */
    /*private*/ static async machineKeys(keys: string, messages: Array<string>): Promise<string> {
        const chosen: boolean[] = (s => { let a=[]; while(s-->0) a.push(false); return a; })(SimulationForm.SLOT_KEYS_$LI$().length);
        const parts: string[] = StringHelper.split(keys, ",");
        let unknown: boolean = false;
        for(let index1 = 0; index1 < parts.length; index1++) {
            let part = parts[index1];
            {
                const key: string = part.trim();
                if (key.length === 0){
                    continue;
                }
                let index: number = -1;
                for(let i: number = 0; i < SimulationForm.SLOT_KEYS_$LI$().length; i++) {{
                    if (SimulationForm.SLOT_KEYS_$LI$()[i] === key){
                        index = i;
                    }
                };}
                if (index < 0){
                    /* add */(messages.push("Unknown machine key \'" + key + "\'.")>0);
                    unknown = true;
                } else {
                    chosen[index] = true;
                }
            }
        }
        const ordered: string = SimulationForm.machineKeys(chosen);
        if (ordered.length === 0 && !unknown){
            /* add */(messages.push("A partial run needs at least one machine.")>0);
        }
        return ordered;
    }

    /**
     * A new list of the messages; used by pages that show them.
     * @param {string[]} messages
     * @return {string[]}
     */
    public static copyOf(messages: Array<string>): Array<string> {
        return <any>(messages.slice(0));
    }
}
SimulationConfigFile["__class"] = "gui.logic.SimulationConfigFile";




import { SimulationForm } from './SimulationForm';


import { ImportedConfig } from './ImportedConfig';

