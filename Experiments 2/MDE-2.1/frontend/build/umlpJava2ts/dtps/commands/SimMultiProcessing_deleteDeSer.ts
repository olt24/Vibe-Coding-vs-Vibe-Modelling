/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMultiProcessing_deleteDeSer extends CommandDeSer<SimMultiProcessing_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimMultiProcessing_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMultiProcessing_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimMultiProcessing_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimMultiProcessing_deleteDeSer["__class"] = "dtps.commands.SimMultiProcessing_deleteDeSer";




import { SimMultiProcessing_delete } from 'dtps/commands/SimMultiProcessing_delete';


import { SimMultiProcessingDeSer } from 'dtps/SimMultiProcessingDeSer';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';

