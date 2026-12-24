/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_setDowntimeMsDeSer extends CommandDeSer<SimMachineResult_setDowntimeMs> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_setDowntimeMs | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_setDowntimeMs(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["downtimeMs"]));
    }

    public buildJson(command: SimMachineResult_setDowntimeMs, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("downtimeMs", command.getDowntimeMs());
    }
}
SimMachineResult_setDowntimeMsDeSer["__class"] = "dtps.commands.SimMachineResult_setDowntimeMsDeSer";




import { SimMachineResult_setDowntimeMs } from 'dtps/commands/SimMachineResult_setDowntimeMs';

