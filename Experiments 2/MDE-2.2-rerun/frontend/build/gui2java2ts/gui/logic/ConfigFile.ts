/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The JSON file in which a run's configuration is exported (SIM-8, I-22). JSweet-safe.
 * @class
 */
export class ConfigFile {
    /**
     * Characters that a file name must not contain.
     */
    static FORBIDDEN: string = "\\/:*?\"<>|";

    static HEX: string = "0123456789abcdef";

    /**
     * {@code <simulationName>.json} with every forbidden character replaced by an underscore.
     * @param {string} simulationName
     * @return {string}
     */
    public static fileName(simulationName: string): string {
        const name: { str: string, toString: Function } = { str: "", toString: function() { return this.str; } };
        for(let i: number = 0; i < simulationName.length; i++) {{
            const character: string = simulationName.substring(i, i + 1);
            /* append */(sb => { sb.str += <any>ConfigFile.FORBIDDEN.indexOf(character) >= 0 ? "_" : character; return sb; })(name);
        };}
        return name + ".json";
    }

    /**
     * The configuration as a JSON object holding exactly the keys of Table 3.3.
     * @param {string} simulationName
     * @param {number} simulationSpeed
     * @param {boolean} allMachines
     * @param {string} machineKeys
     * @param {number} errorChance
     * @param {number} nonRecoverableErrorChance
     * @param {number} maxRetriesPerPackage
     * @param {number} errorRecoveryTimeMs
     * @param {number} redPackagesCount
     * @param {number} bluePackagesCount
     * @param {string} packageOrder
     * @param {number} randomSeed
     * @param {boolean} verboseLog
     * @return {string}
     */
    public static json(simulationName: string, simulationSpeed: number, allMachines: boolean, machineKeys: string, errorChance: number, nonRecoverableErrorChance: number, maxRetriesPerPackage: number, errorRecoveryTimeMs: number, redPackagesCount: number, bluePackagesCount: number, packageOrder: string, randomSeed: number, verboseLog: boolean): string {
        return "{\n" + ConfigFile.member("simulationName", ConfigFile.quoted(simulationName)) + ConfigFile.member("simulationSpeed", "" + simulationSpeed) + ConfigFile.member("allMachines", "" + allMachines) + ConfigFile.member("machineKeys", ConfigFile.quoted(machineKeys)) + ConfigFile.member("errorChancePercent", "" + ConfigFile.percent(errorChance)) + ConfigFile.member("nonRecoverableErrorChancePercent", "" + ConfigFile.percent(nonRecoverableErrorChance)) + ConfigFile.member("maxRetriesPerPackage", "" + maxRetriesPerPackage) + ConfigFile.member("errorRecoveryTimeSec", "" + (<number>Math.floor(errorRecoveryTimeMs / 1000.0)|0)) + ConfigFile.member("redPackagesCount", "" + redPackagesCount) + ConfigFile.member("bluePackagesCount", "" + bluePackagesCount) + ConfigFile.member("packageOrder", ConfigFile.quoted(packageOrder)) + ConfigFile.member("randomSeed", "" + randomSeed) + "  \"verboseLog\": " + verboseLog + "\n}\n";
    }

    /**
     * A text as a JSON string.
     * @param {string} text
     * @return {string}
     */
    public static quoted(text: string): string {
        const out: { str: string, toString: Function } = { str: "\"", toString: function() { return this.str; } };
        for(let i: number = 0; i < text.length; i++) {{
            const c: string = text.charAt(i);
            if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) == '\"'.charCodeAt(0)){
                /* append */(sb => { sb.str += <any>"\\\""; return sb; })(out);
            } else if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) == '\\'.charCodeAt(0)){
                /* append */(sb => { sb.str += <any>"\\\\"; return sb; })(out);
            } else if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) == '\n'.charCodeAt(0)){
                /* append */(sb => { sb.str += <any>"\\n"; return sb; })(out);
            } else if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) == '\r'.charCodeAt(0)){
                /* append */(sb => { sb.str += <any>"\\r"; return sb; })(out);
            } else if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) == '\t'.charCodeAt(0)){
                /* append */(sb => { sb.str += <any>"\\t"; return sb; })(out);
            } else if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) < ' '.charCodeAt(0)){
                const code: number = (c).charCodeAt(0);
                /* append */(sb => { sb.str += <any>ConfigFile.HEX.substring(code % 16, code % 16 + 1); return sb; })(/* append */(sb => { sb.str += <any>ConfigFile.HEX.substring((code / 16|0), (code / 16|0) + 1); return sb; })(/* append */(sb => { sb.str += <any>"\\u00"; return sb; })(out)));
            } else {
                /* append */(sb => { sb.str += <any>text.substring(i, i + 1); return sb; })(out);
            }
        };}
        return /* toString *//* append */(sb => { sb.str += <any>"\""; return sb; })(out).str;
    }

    /*private*/ static member(key: string, value: string): string {
        return "  \"" + key + "\": " + value + ",\n";
    }

    /*private*/ static percent(chance: number): number {
        return (<number>Math.round(chance * 100)|0);
    }
}
ConfigFile["__class"] = "gui.logic.ConfigFile";



