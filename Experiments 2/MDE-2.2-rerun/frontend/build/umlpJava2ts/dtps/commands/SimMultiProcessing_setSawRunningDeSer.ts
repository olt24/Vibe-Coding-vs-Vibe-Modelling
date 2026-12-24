/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMultiProcessing_setSawRunningDeSer extends CommandDeSer<SimMultiProcessing_setSawRunning> {
    async fromJsonObject(jsonObject: any): Promise<(SimMultiProcessing_setSawRunning | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMultiProcessing_setSawRunning(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["sawRunning"]));
    }

    public buildJson(command: SimMultiProcessing_setSawRunning, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("sawRunning", command.isSawRunning());
    }
}
SimMultiProcessing_setSawRunningDeSer["__class"] = "dtps.commands.SimMultiProcessing_setSawRunningDeSer";




import { SimMultiProcessing_setSawRunning } from 'dtps/commands/SimMultiProcessing_setSawRunning';

