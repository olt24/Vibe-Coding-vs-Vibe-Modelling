/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_deleteDeSer extends CommandDeSer<SimulationService_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimulationService_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimulationService_deleteDeSer["__class"] = "dtps.commands.SimulationService_deleteDeSer";




import { SimulationService_delete } from 'dtps/commands/SimulationService_delete';


import { SimulationServiceDeSer } from 'dtps/SimulationServiceDeSer';


import { SimulationService } from 'dtps/SimulationService';

