/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_setFailureReasonDeSer extends CommandDeSer<Simulation_setFailureReason> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_setFailureReason | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_setFailureReason(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["failureReason"]));
    }

    public buildJson(command: Simulation_setFailureReason, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("failureReason", command.getFailureReason());
    }
}
Simulation_setFailureReasonDeSer["__class"] = "dtps.commands.Simulation_setFailureReasonDeSer";




import { Simulation_setFailureReason } from 'dtps/commands/Simulation_setFailureReason';

