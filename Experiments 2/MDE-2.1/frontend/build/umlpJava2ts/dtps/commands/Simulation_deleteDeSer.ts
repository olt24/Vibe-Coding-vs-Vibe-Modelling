/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_deleteDeSer extends CommandDeSer<Simulation_delete> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: Simulation_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
Simulation_deleteDeSer["__class"] = "dtps.commands.Simulation_deleteDeSer";




import { Simulation_delete } from 'dtps/commands/Simulation_delete';


import { SimulationDeSer } from 'dtps/SimulationDeSer';


import { Simulation } from 'dtps/Simulation';

