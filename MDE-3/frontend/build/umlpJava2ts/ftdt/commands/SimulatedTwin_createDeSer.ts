/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedTwin_createDeSer extends CommandDeSer<SimulatedTwin_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedTwin_create | null)> {
        const o: (SimulatedTwin | null) = await new SimulatedTwinDeSer().deserialize(/* getObjectMember */jsonObject["simulatedTwin"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedTwin_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimulatedTwin_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simulatedTwin", (await new SimulatedTwinDeSer().serialize(command.getSimulatedTwin())));
    }
}
SimulatedTwin_createDeSer["__class"] = "ftdt.commands.SimulatedTwin_createDeSer";




import { SimulatedTwin_create } from 'ftdt/commands/SimulatedTwin_create';


import { SimulatedTwinDeSer } from 'ftdt/SimulatedTwinDeSer';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';

