/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationParameters_createDeSer extends CommandDeSer<SimulationParameters_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationParameters_create | null)> {
        const o: (SimulationParameters | null) = await new SimulationParametersDeSer().deserialize(/* getObjectMember */jsonObject["simulationParameters"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationParameters_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimulationParameters_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simulationParameters", (await new SimulationParametersDeSer().serialize(command.getSimulationParameters())));
    }
}
SimulationParameters_createDeSer["__class"] = "ftdt.commands.SimulationParameters_createDeSer";




import { SimulationParameters_create } from 'ftdt/commands/SimulationParameters_create';


import { SimulationParametersDeSer } from 'ftdt/SimulationParametersDeSer';


import { SimulationParameters } from 'ftdt/SimulationParameters';

