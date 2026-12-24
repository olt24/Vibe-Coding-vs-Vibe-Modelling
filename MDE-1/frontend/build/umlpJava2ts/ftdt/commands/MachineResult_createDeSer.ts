/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MachineResult_createDeSer extends CommandDeSer<MachineResult_create> {
    async fromJsonObject(jsonObject: any): Promise<(MachineResult_create | null)> {
        const o: (MachineResult | null) = await new MachineResultDeSer().deserialize(/* getObjectMember */jsonObject["machineResult"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MachineResult_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: MachineResult_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("machineResult", (await new MachineResultDeSer().serialize(command.getMachineResult())));
    }
}
MachineResult_createDeSer["__class"] = "ftdt.commands.MachineResult_createDeSer";




import { MachineResult_create } from 'ftdt/commands/MachineResult_create';


import { MachineResultDeSer } from 'ftdt/MachineResultDeSer';


import { MachineResult } from 'ftdt/MachineResult';

