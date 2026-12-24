/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedSample_deleteDeSer extends CommandDeSer<SimulatedSample_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedSample_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedSample_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimulatedSample_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimulatedSample_deleteDeSer["__class"] = "ftdt.commands.SimulatedSample_deleteDeSer";




import { SimulatedSample_delete } from 'ftdt/commands/SimulatedSample_delete';


import { SimulatedSampleDeSer } from 'ftdt/SimulatedSampleDeSer';


import { SimulatedSample } from 'ftdt/SimulatedSample';

