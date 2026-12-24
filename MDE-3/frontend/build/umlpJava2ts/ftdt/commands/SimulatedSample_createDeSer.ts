/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedSample_createDeSer extends CommandDeSer<SimulatedSample_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedSample_create | null)> {
        const o: (SimulatedSample | null) = await new SimulatedSampleDeSer().deserialize(/* getObjectMember */jsonObject["simulatedSample"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedSample_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimulatedSample_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simulatedSample", (await new SimulatedSampleDeSer().serialize(command.getSimulatedSample())));
    }
}
SimulatedSample_createDeSer["__class"] = "ftdt.commands.SimulatedSample_createDeSer";




import { SimulatedSample_create } from 'ftdt/commands/SimulatedSample_create';


import { SimulatedSampleDeSer } from 'ftdt/SimulatedSampleDeSer';


import { SimulatedSample } from 'ftdt/SimulatedSample';

