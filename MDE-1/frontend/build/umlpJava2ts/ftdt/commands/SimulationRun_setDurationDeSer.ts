/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setDurationDeSer extends CommandDeSer<SimulationRun_setDuration> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setDuration | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setDuration(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["duration"]));
    }

    public buildJson(command: SimulationRun_setDuration, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("duration", command.getDuration());
    }
}
SimulationRun_setDurationDeSer["__class"] = "ftdt.commands.SimulationRun_setDurationDeSer";




import { SimulationRun_setDuration } from 'ftdt/commands/SimulationRun_setDuration';

