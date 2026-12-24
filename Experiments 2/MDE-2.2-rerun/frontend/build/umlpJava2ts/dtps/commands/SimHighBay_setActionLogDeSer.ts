/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_setActionLogDeSer extends CommandDeSer<SimHighBay_setActionLog> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_setActionLog | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_setActionLog(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["actionLog"]));
    }

    public buildJson(command: SimHighBay_setActionLog, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actionLog", command.getActionLog());
    }
}
SimHighBay_setActionLogDeSer["__class"] = "dtps.commands.SimHighBay_setActionLogDeSer";




import { SimHighBay_setActionLog } from 'dtps/commands/SimHighBay_setActionLog';

