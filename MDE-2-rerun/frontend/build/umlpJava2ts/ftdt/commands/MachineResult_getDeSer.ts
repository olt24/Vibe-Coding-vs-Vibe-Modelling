/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MachineResult_getDeSer extends CommandDeSer<MachineResult_get> {
    async fromJsonObject(jsonObject: any): Promise<(MachineResult_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MachineResult_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MachineResult_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MachineResult_getDeSer["__class"] = "ftdt.commands.MachineResult_getDeSer";




import { MachineResult_get } from 'ftdt/commands/MachineResult_get';

