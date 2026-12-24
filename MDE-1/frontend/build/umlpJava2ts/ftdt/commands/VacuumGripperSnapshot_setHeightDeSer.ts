/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot_setHeightDeSer extends CommandDeSer<VacuumGripperSnapshot_setHeight> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperSnapshot_setHeight | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperSnapshot_setHeight(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["height"]));
    }

    public buildJson(command: VacuumGripperSnapshot_setHeight, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("height", command.getHeight());
    }
}
VacuumGripperSnapshot_setHeightDeSer["__class"] = "ftdt.commands.VacuumGripperSnapshot_setHeightDeSer";




import { VacuumGripperSnapshot_setHeight } from 'ftdt/commands/VacuumGripperSnapshot_setHeight';

