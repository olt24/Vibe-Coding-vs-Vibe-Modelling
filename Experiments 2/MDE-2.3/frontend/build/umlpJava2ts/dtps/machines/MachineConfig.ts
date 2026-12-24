/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The machine configuration file: a base topic and, per machine type, its invented factors and its
 * instances as topic suffixes below the base topic. Lists keep the order of the file.
 * @param {string} baseTopic
 * @param {IUMLPList} types
 * @class
 */
export class MachineConfig {
    /*private*/ __baseTopic: string;

    /*private*/ __types: IUMLPList<MachineConfig.MachineType>;

    static CLASSPATH_PREFIX: string = "classpath:";

    static FILE_PREFIX: string = "file:";

    static TRAILING_NUMBER: Pattern; public static TRAILING_NUMBER_$LI$(): Pattern { if (MachineConfig.TRAILING_NUMBER == null) { MachineConfig.TRAILING_NUMBER = Pattern.compile("(\\d+)$"); }  return MachineConfig.TRAILING_NUMBER; }

    /**
     * @param {string} location {@code classpath:name}, {@code file:path} or a plain file system path
     * @throws IllegalStateException if the file cannot be read or is invalid
     * @return {MachineConfig}
     */
    public static async load(location: string): Promise<MachineConfig> {
        const stream: { str: string, cursor: number } = MachineConfig.open(location);
        try {
            return await MachineConfig.read(stream);
        } catch(e) {
            throw Object.defineProperty(new Error("Invalid machine configuration \'" + location + "\': " + e.message), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        } finally {
            stream.close();
        }
    }

    static async read(stream: { str: string, cursor: number }): Promise<MachineConfig> {
        const root: JsonNode = new ObjectMapper().readTree(stream);
        MachineConfig.require(root != null && root.isObject(), "the file must hold a JSON object");
        const baseTopic: string = MachineConfig.text(root, "baseTopic");
        const seen: Array<string> = <any>([]);
        const types: IUMLPList<MachineConfig.MachineType> = <any>(new UMLPArrayList());
        for(let index=(MachineConfig.array(root, "machineTypes")).iterator();index.hasNext();) {
            let entry = index.next();
            {
                const type: string = MachineConfig.text(entry, "type");
                const instances: IUMLPList<string> = <any>(new UMLPArrayList());
                for(let index=(MachineConfig.array(entry, "instances")).iterator();index.hasNext();) {
                    let instance = index.next();
                    {
                        MachineConfig.require(instance.isTextual(), "an instance of " + type + " is not a string");
                        const suffix: string = instance.asText();
                        MachineConfig.require(MachineConfig.TRAILING_NUMBER_$LI$().matcher(suffix).find(), "instance \'" + suffix + "\' does not end in a number");
                        MachineConfig.require(/* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(seen, suffix), "instance \'" + suffix + "\' is listed twice");
                        await instances.add(suffix);
                    }
                }
                await types.add((() => { let __o : any = new MachineConfig.MachineType(type, MachineConfig.factor(entry, "co2PerEvent"), MachineConfig.factor(entry, "electricityKwhPerEvent"), List.copyOf<any>(instances)); __o.__delegate = new MachineConfig.MachineType(type, MachineConfig.factor(entry, "co2PerEvent"), MachineConfig.factor(entry, "electricityKwhPerEvent"), List.copyOf<any>(instances)); return __o; })());
            }
        }
        return (() => { let __o : any = new MachineConfig(baseTopic, List.copyOf<any>(types)); __o.__delegate = new MachineConfig(baseTopic, List.copyOf<any>(types)); return __o; })();
    }

    /**
     * Type, then # and the number that ends the machine ID, without leading zeros.
     * @param {string} type
     * @param {string} machineId
     * @return {string}
     */
    public static displayName(type: string, machineId: string): string {
        const number: Matcher = MachineConfig.TRAILING_NUMBER_$LI$().matcher(machineId);
        MachineConfig.require(number.find(), "machine ID \'" + machineId + "\' does not end in a number");
        return type + " #" + new java.math.BigInteger(number.group(1));
    }

    static open(location: string): { str: string, cursor: number } {
        if (/* startsWith */((str, searchString, position = 0) => str.substr(position, searchString.length) === searchString)(location, MachineConfig.CLASSPATH_PREFIX)){
            const name: string = location.substring(MachineConfig.CLASSPATH_PREFIX.length);
            const absolute: string = /* startsWith */((str, searchString, position = 0) => str.substr(position, searchString.length) === searchString)(name, "/") ? name : "/" + name;
            const stream: { str: string, cursor: number } = MachineConfig.getResourceAsStream(absolute);
            if (stream == null){
                throw Object.defineProperty(new Error("no such classpath resource"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.io.IOException','java.lang.Object','java.lang.Exception'] });
            }
            return stream;
        }
        const path: string = /* startsWith */((str, searchString, position = 0) => str.substr(position, searchString.length) === searchString)(location, MachineConfig.FILE_PREFIX) ? location.substring(MachineConfig.FILE_PREFIX.length) : location;
        return Files.newInputStream(Path.of(path));
    }

    static text(node: JsonNode, field: string): string {
        const value: JsonNode = node.get(field);
        MachineConfig.require(value != null && value.isTextual() && !(value.asText().trim().length === 0), "\'" + field + "\' must be a non-empty string");
        return value.asText();
    }

    static array(node: JsonNode, field: string): JsonNode {
        const value: JsonNode = node.get(field);
        MachineConfig.require(value != null && value.isArray() && !value.isEmpty(), "\'" + field + "\' must be a non-empty array");
        return value;
    }

    static factor(node: JsonNode, field: string): number {
        const value: JsonNode = node.get(field);
        MachineConfig.require(value != null && value.isNumber() && value.asDouble() >= 0, "\'" + field + "\' must be a number of at least 0");
        return value.asDouble();
    }

    static require(condition: boolean, message: string) {
        if (!condition){
            throw Object.defineProperty(new Error(message), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
    }

    constructor() {
        if (this.__baseTopic === undefined) { this.__baseTopic = null; }
        if (this.__types === undefined) { this.__types = null; }
    }
}
MachineConfig["__class"] = "dtps.machines.MachineConfig";


export namespace MachineConfig {

    export class MachineType {
        public __parent: any;
        __type: string;

        __co2PerEvent: number;

        __electricityKwhPerEvent: number;

        __instances: IUMLPList<string>;

        constructor(__parent: any) {
            this.__parent = __parent;
            if (this.__type === undefined) { this.__type = null; }
            if (this.__co2PerEvent === undefined) { this.__co2PerEvent = 0; }
            if (this.__electricityKwhPerEvent === undefined) { this.__electricityKwhPerEvent = 0; }
            if (this.__instances === undefined) { this.__instances = null; }
        }
    }
    MachineType["__class"] = "dtps.machines.MachineConfig.MachineType";

}



