/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_setDurationDeSer extends CommandDeSer<SimMachineResult_setDuration> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_setDuration | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_setDuration(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["duration"]));
    }

    public buildJson(command: SimMachineResult_setDuration, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("duration", command.getDuration());
    }
}
SimMachineResult_setDurationDeSer["__class"] = "dtps.commands.SimMachineResult_setDurationDeSer";




import { SimMachineResult_setDuration } from 'dtps/commands/SimMachineResult_setDuration';

