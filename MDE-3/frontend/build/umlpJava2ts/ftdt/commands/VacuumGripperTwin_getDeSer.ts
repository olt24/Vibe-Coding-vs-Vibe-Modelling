/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperTwin_getDeSer extends CommandDeSer<VacuumGripperTwin_get> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperTwin_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperTwin_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: VacuumGripperTwin_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
VacuumGripperTwin_getDeSer["__class"] = "ftdt.commands.VacuumGripperTwin_getDeSer";




import { VacuumGripperTwin_get } from 'ftdt/commands/VacuumGripperTwin_get';

