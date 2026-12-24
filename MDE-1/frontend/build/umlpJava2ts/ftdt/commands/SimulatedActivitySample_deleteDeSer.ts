/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedActivitySample_deleteDeSer extends CommandDeSer<SimulatedActivitySample_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedActivitySample_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedActivitySample_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimulatedActivitySample_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimulatedActivitySample_deleteDeSer["__class"] = "ftdt.commands.SimulatedActivitySample_deleteDeSer";




import { SimulatedActivitySample_delete } from 'ftdt/commands/SimulatedActivitySample_delete';


import { SimulatedActivitySampleDeSer } from 'ftdt/SimulatedActivitySampleDeSer';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';

