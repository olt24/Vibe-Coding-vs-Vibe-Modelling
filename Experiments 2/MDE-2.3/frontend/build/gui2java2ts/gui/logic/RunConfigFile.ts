/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The configuration file of a run (SRS SIM-8 and SIM-9, PLAN.md "JSON and CSV", I-22 and I-23). Plain Java
 * that JSweet can transpile; only {@link #members(String)} is the browser's JSON parser.
 * @class
 */
export class RunConfigFile {
    static FORBIDDEN_IN_NAMES: string = "\\/:*?\"<>|";

    static HEX: string = "0123456789abcdef";

    static MAXIMUM: number = 2147483647;

    /**
     * The first entry of {@link #members(String)} for a text that is a JSON object.
     */
    public static OBJECT: string = "object";

    static TEXT: string = "string";

    static NUMBER: string = "number";

    static TRUTH: string = "boolean";

    static NOTHING: string = "null";

    /**
     * The name of the file of a run: its name, without what a file name cannot hold.
     * @param {string} simulationName
     * @return {string}
     */
    public static fileName(simulationName: string): string {
        let name: string = "";
        for(let i: number = 0; i < simulationName.length; i++) {{
            const character: string = simulationName.substring(i, i + 1);
            name += /* contains */(RunConfigFile.FORBIDDEN_IN_NAMES.indexOf(character) != -1) ? "_" : character;
        };}
        return name + ".json";
    }

    /**
     * The slot keys of a comma-separated list.
     * @param {string} machineKeys
     * @return {string[]}
     */
    public static async keys(machineKeys: string): Promise<Array<string>> {
        const keys: Array<string> = <any>([]);
        {
            let array = StringHelper.split(machineKeys, ",");
            for(let index = 0; index < array.length; index++) {
                let part = array[index];
                {
                    if (!/* isEmpty */(part.trim().length === 0)){
                        /* add */(keys.push(part.trim())>0);
                    }
                }
            }
        }
        return keys;
    }

    /**
     * The text of the file for these values, with exactly the keys of Table 3.3.
     * @param {RunForm} form
     * @return {string}
     */
    public static async json(form: RunForm): Promise<string> {
        return "{\n  \"simulationName\": " + RunConfigFile.quoted(form.name) + ",\n  \"simulationSpeed\": " + form.speed + ",\n  \"allMachines\": " + form.isFullRun() + ",\n  \"machineKeys\": " + RunConfigFile.quoted((await form.machineKeys())) + ",\n  \"errorChancePercent\": " + form.errorChance + ",\n  \"nonRecoverableErrorChancePercent\": " + form.nonRecoverableShare + ",\n  \"maxRetriesPerPackage\": " + form.retries + ",\n  \"errorRecoveryTimeSec\": " + form.recoveryTime + ",\n  \"redPackagesCount\": " + form.redCount + ",\n  \"bluePackagesCount\": " + form.blueCount + ",\n  \"packageOrder\": " + RunConfigFile.quoted(form.packageOrder) + ",\n  \"randomSeed\": " + form.seed + ",\n  \"verboseLog\": " + form.verboseLog + "\n}\n";
    }

    /**
     * Reads a file: missing keys, also those with null, take their defaults, unknown ones are ignored, and
     * everything else must fit. The checks made before a run is created apply as well (SIM-1).
     * @param {string} text
     * @return {RunConfigFile.Content}
     */
    public async read(text: string): Promise<RunConfigFile.Content> {
        const content: RunConfigFile.Content = new RunConfigFile.Content();
        const members: Array<string> = (await GemListUtil.toArraySync(this.members(text)));
        if (/* isEmpty */(members.length == 0)){
            content.problem = "The file is not a JSON object";
            return content;
        }
        const form: RunForm = content.form;
        form.anySpeed = true;
        form.name = await RunConfigFile.text(content, members, "simulationName", "");
        form.speed = await RunConfigFile.number(content, members, "simulationSpeed", "0", 1, RunConfigFile.MAXIMUM);
        const allMachines: boolean = await RunConfigFile.truth(content, members, "allMachines");
        form.mode = allMachines ? RunForm.FULL_RUN : RunForm.PARTIAL_RUN;
        form.selectedKeys = (await GemListUtil.toArraySync(await RunConfigFile.keys((await RunConfigFile.text(content, members, "machineKeys", "")))));
        form.errorChance = await RunConfigFile.number(content, members, "errorChancePercent", "0", 0, RunConfigFile.MAXIMUM);
        form.nonRecoverableShare = await RunConfigFile.number(content, members, "nonRecoverableErrorChancePercent", "0", 0, 100);
        form.retries = await RunConfigFile.number(content, members, "maxRetriesPerPackage", "2", 0, RunConfigFile.MAXIMUM);
        form.recoveryTime = await RunConfigFile.number(content, members, "errorRecoveryTimeSec", "0", 0, RunConfigFile.MAXIMUM);
        form.redCount = await RunConfigFile.number(content, members, "redPackagesCount", "1", 0, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR);
        form.blueCount = await RunConfigFile.number(content, members, "bluePackagesCount", "1", 0, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR);
        form.packageOrder = await RunConfigFile.text(content, members, "packageOrder", RunForm.COLOR_SORTED);
        form.seed = await RunConfigFile.number(content, members, "randomSeed", "0", 0, RunConfigFile.MAXIMUM);
        form.verboseLog = await RunConfigFile.truth(content, members, "verboseLog");
        if (!(RunForm.COLOR_SORTED === form.packageOrder) && !(RunForm.RANDOM === form.packageOrder)){
            RunConfigFile.note(content, "packageOrder must be COLOR_SORTED or RANDOM");
        }
        for(let index = 0; index < form.selectedKeys.length; index++) {
            let key = form.selectedKeys[index];
            {
                if (!/* contains */((await GemListUtil.toArraySync((await RunForm.slotKeys()))).indexOf(<any>(key)) >= 0)){
                    RunConfigFile.note(content, "Unknown machine \'" + key + "\' in machineKeys");
                }
            }
        }
        if (/* isEmpty */(content.problem.length === 0)){
            content.problem = await form.problem();
        }
        return content;
    }

    /**
     * The members of the JSON object in the text: the entry {@link #OBJECT}, then three entries for each
     * member: key, JavaScript type of the value ("null" for null) and the value as text. An empty list if the
     * text is no JSON object; not null, which the transpiled caller would turn into an empty list anyway. The
     * body is the browser's; tests on the JVM provide one in a subclass.
     * @param {string} text
     * @return {string[]}
     */
    members(text: string): Array<string> {
        let parsed: any; try { parsed = JSON.parse(text); } catch (error) { return []; } if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) { return []; } const members: string[] = ['object']; for (const key of Object.keys(parsed)) { const value = parsed[key]; members.push(key, value === null ? 'null' : typeof value, String(value)); } return members;
    }

    static async text(content: RunConfigFile.Content, members: Array<string>, key: string, missing: string): Promise<string> {
        return await RunConfigFile.value(content, members, key, RunConfigFile.TEXT, missing, key + " must be text");
    }

    static async truth(content: RunConfigFile.Content, members: Array<string>, key: string): Promise<boolean> {
        return "true" === (await RunConfigFile.value(content, members, key, RunConfigFile.TRUTH, "false", key + " must be true or false"));
    }

    static async number(content: RunConfigFile.Content, members: Array<string>, key: string, missing: string, minimum: number, maximum: number): Promise<string> {
        const problem: string = key + " must be a whole number from " + minimum + " to " + maximum;
        const value: string = await RunConfigFile.value(content, members, key, RunConfigFile.NUMBER, missing, problem);
        if (!RunForm.isUpTo(value, maximum) || (minimum > 0 && RunForm.isUpTo(value, minimum - 1))){
            RunConfigFile.note(content, problem);
        }
        return value;
    }

    static async value(content: RunConfigFile.Content, members: Array<string>, key: string, type: string, missing: string, problem: string): Promise<string> {
        for(let i: number = 1; i + 2 < /* size */(<number>members.length); i += 3) {{
            if ((/* get */members[i] === key) && !(RunConfigFile.NOTHING === /* get */members[i + 1])){
                if (!(type === /* get */members[i + 1])){
                    RunConfigFile.note(content, problem);
                    return missing;
                }
                return /* get */members[i + 2];
            }
        };}
        return missing;
    }

    /**
     * Keeps the first problem found.
     * @param {RunConfigFile.Content} content
     * @param {string} problem
     * @private
     */
    static note(content: RunConfigFile.Content, problem: string) {
        if (/* isEmpty */(content.problem.length === 0)){
            content.problem = problem;
        }
    }

    static quoted(text: string): string {
        let escaped: string = "";
        for(let i: number = 0; i < text.length; i++) {{
            const character: string = text.substring(i, i + 1);
            const code: number = /* codePointAt */text.charCodeAt(i);
            if (("\"" === character) || ("\\" === character)){
                escaped += "\\" + character;
            } else if (code < 32){
                escaped += "\\u00" + RunConfigFile.HEX.substring((code / 16|0), (code / 16|0) + 1) + RunConfigFile.HEX.substring(code % 16, code % 16 + 1);
            } else {
                escaped += character;
            }
        };}
        return "\"" + escaped + "\"";
    }
}
RunConfigFile["__class"] = "gui.logic.RunConfigFile";


export namespace RunConfigFile {

    /**
     * What reading a file gave: either a problem, or the values of the run to start.
     * @class
     */
    export class Content {
        /**
         * Why no run can be started from the file, or an empty text.
         */
        public problem: string;

        /**
         * The values of the run; only without a problem.
         */
        public form: RunForm;

        constructor() {
            this.problem = "";
            this.form = new RunForm();
        }
    }
    Content["__class"] = "gui.logic.RunConfigFile.Content";

}




import { DtpsUiConstants } from './DtpsUiConstants';


import { RunForm } from './RunForm';

