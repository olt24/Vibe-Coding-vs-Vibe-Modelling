/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMultiProcessing_setOvenLightDeSer extends CommandDeSer<SimMultiProcessing_setOvenLight> {
    async fromJsonObject(jsonObject: any): Promise<(SimMultiProcessing_setOvenLight | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMultiProcessing_setOvenLight(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["ovenLight"]));
    }

    public buildJson(command: SimMultiProcessing_setOvenLight, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("ovenLight", command.isOvenLight());
    }
}
SimMultiProcessing_setOvenLightDeSer["__class"] = "dtps.commands.SimMultiProcessing_setOvenLightDeSer";




import { SimMultiProcessing_setOvenLight } from 'dtps/commands/SimMultiProcessing_setOvenLight';

