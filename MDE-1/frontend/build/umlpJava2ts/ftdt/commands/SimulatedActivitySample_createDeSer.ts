/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedActivitySample_createDeSer extends CommandDeSer<SimulatedActivitySample_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedActivitySample_create | null)> {
        const o: (SimulatedActivitySample | null) = await new SimulatedActivitySampleDeSer().deserialize(/* getObjectMember */jsonObject["simulatedActivitySample"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedActivitySample_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimulatedActivitySample_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simulatedActivitySample", (await new SimulatedActivitySampleDeSer().serialize(command.getSimulatedActivitySample())));
    }
}
SimulatedActivitySample_createDeSer["__class"] = "ftdt.commands.SimulatedActivitySample_createDeSer";




import { SimulatedActivitySample_create } from 'ftdt/commands/SimulatedActivitySample_create';


import { SimulatedActivitySampleDeSer } from 'ftdt/SimulatedActivitySampleDeSer';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';

