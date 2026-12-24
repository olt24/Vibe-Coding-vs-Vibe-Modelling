/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * Reads a recording: one message per line with six comma-separated fields and no header. A field in
 * double quotes may contain commas, and two double quotes inside it stand for one.
 * @class
 */
export class RecordingReader {
    static FIELDS: number = 6;

    constructor() {
    }

    /**
     * Reads the whole recording.
     * 
     * @throws IOException if the file cannot be read
     * @throws IllegalArgumentException if it is empty or a line is malformed
     * @param {*} file
     * @return {IUMLPList}
     */
    public static async read(file: Path): Promise<IUMLPList<RecordedMessage>> {
        const lines: IUMLPList<string> = Files.readAllLines(file, StandardCharsets.UTF_8);
        if (lines.isEmpty()){
            throw Object.defineProperty(new Error("The recording " + file + " is empty"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        const messages: IUMLPList<RecordedMessage> = <any>(new UMLPArrayList());
        for(let i: number = 0; i < lines.size(); i++) {{
            try {
                await messages.add((await RecordingReader.parse((await lines.get(i)))));
            } catch(e) {
                throw Object.defineProperty(new Error("Line " + (i + 1) + " of " + file + ": " + e.message), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
            }
        };}
        return messages;
    }

    /**
     * Parses one line of a recording.
     * @param {string} line
     * @return {RecordedMessage}
     */
    static async parse(line: string): Promise<RecordedMessage> {
        const fields: IUMLPList<string> = await RecordingReader.split(line);
        if (fields.size() !== RecordingReader.FIELDS){
            throw Object.defineProperty(new Error("expected " + RecordingReader.FIELDS + " fields but found " + fields.size()), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        if (/* isEmpty */((await fields.get(0)).length === 0)){
            throw Object.defineProperty(new Error("empty topic"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        const qos: number = /* parseInt */parseInt((await fields.get(2)));
        if (qos < 0 || qos > 2){
            throw Object.defineProperty(new Error("invalid QoS " + qos), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        const gap: number = /* parseDouble */parseFloat((await fields.get(5)));
        if (!/* isFinite */((value) => !isNaN(value) && Number.NEGATIVE_INFINITY !== value && Number.POSITIVE_INFINITY !== value)(gap) || gap < 0){
            throw Object.defineProperty(new Error("invalid gap " + await fields.get(5)), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        return (() => { let __o : any = new RecordedMessage(await fields.get(0), await fields.get(1), qos, RecordingReader.parseFlag((await fields.get(3))), /* parseDouble */parseFloat((await fields.get(4))), gap); __o.__delegate = new RecordedMessage(await fields.get(0), await fields.get(1), qos, RecordingReader.parseFlag((await fields.get(3))), /* parseDouble */parseFloat((await fields.get(4))), gap); return __o; })();
    }

    /*private*/ static parseFlag(text: string): boolean {
        if (/* equalsIgnoreCase */((o1, o2) => o1.toUpperCase() === (o2===null ? o2 : o2.toUpperCase()))(text, "true")){
            return true;
        }
        if (/* equalsIgnoreCase */((o1, o2) => o1.toUpperCase() === (o2===null ? o2 : o2.toUpperCase()))(text, "false")){
            return false;
        }
        throw Object.defineProperty(new Error("invalid retain flag " + text), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
    }

    /*private*/ static async split(line: string): Promise<IUMLPList<string>> {
        const fields: IUMLPList<string> = <any>(new UMLPArrayList());
        const field: { str: string, toString: Function } = { str: "", toString: function() { return this.str; } };
        let i: number = 0;
        while((true)) {{
            /* setLength */((sb, length) => sb.str = sb.str.substring(0, length))(field, 0);
            if (i < line.length && (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(line.charAt(i)) == '\"'.charCodeAt(0)){
                i++;
                let closed: boolean = false;
                while((i < line.length && !closed)) {{
                    const c: string = line.charAt(i++);
                    if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) != '\"'.charCodeAt(0)){
                        /* append */(sb => { sb.str += <any>c; return sb; })(field);
                    } else if (i < line.length && (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(line.charAt(i)) == '\"'.charCodeAt(0)){
                        /* append */(sb => { sb.str += <any>'\"'; return sb; })(field);
                        i++;
                    } else {
                        closed = true;
                    }
                }};
                if (!closed || (i < line.length && (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(line.charAt(i)) != ','.charCodeAt(0))){
                    throw Object.defineProperty(new Error("malformed quoted field"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
                }
            } else {
                while((i < line.length && (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(line.charAt(i)) != ','.charCodeAt(0))) {{
                    /* append */(sb => { sb.str += <any>line.charAt(i++); return sb; })(field);
                }};
            }
            await fields.add(/* toString */field.str);
            if (i >= line.length){
                return fields;
            }
            i++;
        }};
    }
}
RecordingReader["__class"] = "ftdt.replay.RecordingReader";




import { RecordedMessage } from 'ftdt/replay/RecordedMessage';

