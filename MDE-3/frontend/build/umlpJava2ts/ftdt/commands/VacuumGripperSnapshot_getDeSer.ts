/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot_getDeSer extends CommandDeSer<VacuumGripperSnapshot_get> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperSnapshot_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperSnapshot_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: VacuumGripperSnapshot_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
VacuumGripperSnapshot_getDeSer["__class"] = "ftdt.commands.VacuumGripperSnapshot_getDeSer";




import { VacuumGripperSnapshot_get } from 'ftdt/commands/VacuumGripperSnapshot_get';

