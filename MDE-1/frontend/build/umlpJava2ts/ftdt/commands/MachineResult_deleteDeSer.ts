/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MachineResult_deleteDeSer extends CommandDeSer<MachineResult_delete> {
    async fromJsonObject(jsonObject: any): Promise<(MachineResult_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MachineResult_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MachineResult_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MachineResult_deleteDeSer["__class"] = "ftdt.commands.MachineResult_deleteDeSer";




import { MachineResult_delete } from 'ftdt/commands/MachineResult_delete';


import { MachineResultDeSer } from 'ftdt/MachineResultDeSer';


import { MachineResult } from 'ftdt/MachineResult';

