/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_getDeSer extends CommandDeSer<Simulation_get> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: Simulation_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
Simulation_getDeSer["__class"] = "dtps.commands.Simulation_getDeSer";




import { Simulation_get } from 'dtps/commands/Simulation_get';

