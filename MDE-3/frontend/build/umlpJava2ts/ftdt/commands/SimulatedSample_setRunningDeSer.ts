/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedSample_setRunningDeSer extends CommandDeSer<SimulatedSample_setRunning> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedSample_setRunning | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedSample_setRunning(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["running"]));
    }

    public buildJson(command: SimulatedSample_setRunning, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("running", command.isRunning());
    }
}
SimulatedSample_setRunningDeSer["__class"] = "ftdt.commands.SimulatedSample_setRunningDeSer";




import { SimulatedSample_setRunning } from 'ftdt/commands/SimulatedSample_setRunning';

