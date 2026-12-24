/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMultiProcessing_setConfigDeSer extends CommandDeSer<SimMultiProcessing_setConfig> {
    async fromJsonObject(jsonObject: any): Promise<(SimMultiProcessing_setConfig | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMultiProcessing_setConfig(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["configGemId"]));
    }

    public buildJson(command: SimMultiProcessing_setConfig, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("configGemId", command.getConfigGemId());
    }
}
SimMultiProcessing_setConfigDeSer["__class"] = "dtps.commands.SimMultiProcessing_setConfigDeSer";




import { SimMultiProcessing_setConfig } from 'dtps/commands/SimMultiProcessing_setConfig';

