/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachine_getDeSer extends CommandDeSer<SimMachine_get> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachine_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachine_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimMachine_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimMachine_getDeSer["__class"] = "dtps.commands.SimMachine_getDeSer";




import { SimMachine_get } from 'dtps/commands/SimMachine_get';

