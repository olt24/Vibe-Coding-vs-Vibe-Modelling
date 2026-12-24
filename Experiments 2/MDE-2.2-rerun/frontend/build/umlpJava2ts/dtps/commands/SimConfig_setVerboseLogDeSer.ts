/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setVerboseLogDeSer extends CommandDeSer<SimConfig_setVerboseLog> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setVerboseLog | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setVerboseLog(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["verboseLog"]));
    }

    public buildJson(command: SimConfig_setVerboseLog, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("verboseLog", command.isVerboseLog());
    }
}
SimConfig_setVerboseLogDeSer["__class"] = "dtps.commands.SimConfig_setVerboseLogDeSer";




import { SimConfig_setVerboseLog } from 'dtps/commands/SimConfig_setVerboseLog';

