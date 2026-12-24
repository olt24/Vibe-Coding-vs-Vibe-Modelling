/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_createDeSer extends CommandDeSer<Simulation_create> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_create | null)> {
        const o: (Simulation | null) = await new SimulationDeSer().deserialize(/* getObjectMember */jsonObject["simulation"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: Simulation_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simulation", (await new SimulationDeSer().serialize(command.getSimulation())));
    }
}
Simulation_createDeSer["__class"] = "dtps.commands.Simulation_createDeSer";




import { Simulation_create } from 'dtps/commands/Simulation_create';


import { SimulationDeSer } from 'dtps/SimulationDeSer';


import { Simulation } from 'dtps/Simulation';

