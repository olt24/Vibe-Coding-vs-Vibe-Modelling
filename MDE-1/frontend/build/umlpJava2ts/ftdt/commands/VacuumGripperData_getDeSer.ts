/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperData_getDeSer extends CommandDeSer<VacuumGripperData_get> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperData_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperData_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: VacuumGripperData_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
VacuumGripperData_getDeSer["__class"] = "ftdt.commands.VacuumGripperData_getDeSer";




import { VacuumGripperData_get } from 'ftdt/commands/VacuumGripperData_get';

