/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_createDeSer extends CommandDeSer<SimMachineResult_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_create | null)> {
        const o: (SimMachineResult | null) = await new SimMachineResultDeSer().deserialize(/* getObjectMember */jsonObject["simMachineResult"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimMachineResult_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simMachineResult", (await new SimMachineResultDeSer().serialize(command.getSimMachineResult())));
    }
}
SimMachineResult_createDeSer["__class"] = "dtps.commands.SimMachineResult_createDeSer";




import { SimMachineResult_create } from 'dtps/commands/SimMachineResult_create';


import { SimMachineResultDeSer } from 'dtps/SimMachineResultDeSer';


import { SimMachineResult } from 'dtps/SimMachineResult';

