/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_createDeSer extends CommandDeSer<SimulationService_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_create | null)> {
        const o: (SimulationService | null) = await new SimulationServiceDeSer().deserialize(/* getObjectMember */jsonObject["simulationService"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimulationService_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simulationService", (await new SimulationServiceDeSer().serialize(command.getSimulationService())));
    }
}
SimulationService_createDeSer["__class"] = "dtps.commands.SimulationService_createDeSer";




import { SimulationService_create } from 'dtps/commands/SimulationService_create';


import { SimulationServiceDeSer } from 'dtps/SimulationServiceDeSer';


import { SimulationService } from 'dtps/SimulationService';

