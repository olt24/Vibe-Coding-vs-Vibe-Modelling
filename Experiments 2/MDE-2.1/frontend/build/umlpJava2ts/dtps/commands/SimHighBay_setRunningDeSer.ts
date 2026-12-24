/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_setRunningDeSer extends CommandDeSer<SimHighBay_setRunning> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_setRunning | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_setRunning(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["running"]));
    }

    public buildJson(command: SimHighBay_setRunning, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("running", command.isRunning());
    }
}
SimHighBay_setRunningDeSer["__class"] = "dtps.commands.SimHighBay_setRunningDeSer";




import { SimHighBay_setRunning } from 'dtps/commands/SimHighBay_setRunning';

