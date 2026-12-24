/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedSample_getDeSer extends CommandDeSer<SimulatedSample_get> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedSample_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedSample_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimulatedSample_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimulatedSample_getDeSer["__class"] = "ftdt.commands.SimulatedSample_getDeSer";




import { SimulatedSample_get } from 'ftdt/commands/SimulatedSample_get';

