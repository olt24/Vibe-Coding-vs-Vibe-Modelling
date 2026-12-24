/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_deleteDeSer extends CommandDeSer<SimulationRun_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimulationRun_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimulationRun_deleteDeSer["__class"] = "ftdt.commands.SimulationRun_deleteDeSer";




import { SimulationRun_delete } from 'ftdt/commands/SimulationRun_delete';


import { SimulationRunDeSer } from 'ftdt/SimulationRunDeSer';


import { SimulationRun } from 'ftdt/SimulationRun';

