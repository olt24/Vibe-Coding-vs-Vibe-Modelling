/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_createDeSer extends CommandDeSer<SimulationRun_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_create | null)> {
        const o: (SimulationRun | null) = await new SimulationRunDeSer().deserialize(/* getObjectMember */jsonObject["simulationRun"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimulationRun_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simulationRun", (await new SimulationRunDeSer().serialize(command.getSimulationRun())));
    }
}
SimulationRun_createDeSer["__class"] = "ftdt.commands.SimulationRun_createDeSer";




import { SimulationRun_create } from 'ftdt/commands/SimulationRun_create';


import { SimulationRunDeSer } from 'ftdt/SimulationRunDeSer';


import { SimulationRun } from 'ftdt/SimulationRun';

