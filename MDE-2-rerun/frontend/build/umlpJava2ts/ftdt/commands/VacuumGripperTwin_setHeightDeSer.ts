/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperTwin_setHeightDeSer extends CommandDeSer<VacuumGripperTwin_setHeight> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperTwin_setHeight | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperTwin_setHeight(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["height"]));
    }

    public buildJson(command: VacuumGripperTwin_setHeight, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("height", command.getHeight());
    }
}
VacuumGripperTwin_setHeightDeSer["__class"] = "ftdt.commands.VacuumGripperTwin_setHeightDeSer";




import { VacuumGripperTwin_setHeight } from 'ftdt/commands/VacuumGripperTwin_setHeight';

