/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_setStartTimeDeSer extends CommandDeSer<Simulation_setStartTime> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_setStartTime | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_setStartTime(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["startTime"]));
    }

    public buildJson(command: Simulation_setStartTime, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("startTime", command.getStartTime());
    }
}
Simulation_setStartTimeDeSer["__class"] = "dtps.commands.Simulation_setStartTimeDeSer";




import { Simulation_setStartTime } from 'dtps/commands/Simulation_setStartTime';

