/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMultiProcessing_setItemInOvenDeSer extends CommandDeSer<SimMultiProcessing_setItemInOven> {
    async fromJsonObject(jsonObject: any): Promise<(SimMultiProcessing_setItemInOven | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMultiProcessing_setItemInOven(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["itemInOven"]));
    }

    public buildJson(command: SimMultiProcessing_setItemInOven, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("itemInOven", command.isItemInOven());
    }
}
SimMultiProcessing_setItemInOvenDeSer["__class"] = "dtps.commands.SimMultiProcessing_setItemInOvenDeSer";




import { SimMultiProcessing_setItemInOven } from 'dtps/commands/SimMultiProcessing_setItemInOven';

