/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MachineData_getDeSer extends CommandDeSer<MachineData_get> {
    async fromJsonObject(jsonObject: any): Promise<(MachineData_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MachineData_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MachineData_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MachineData_getDeSer["__class"] = "ftdt.commands.MachineData_getDeSer";




import { MachineData_get } from 'ftdt/commands/MachineData_get';

