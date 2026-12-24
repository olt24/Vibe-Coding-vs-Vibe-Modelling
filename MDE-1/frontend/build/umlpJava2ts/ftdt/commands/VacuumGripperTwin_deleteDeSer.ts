/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperTwin_deleteDeSer extends CommandDeSer<VacuumGripperTwin_delete> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperTwin_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperTwin_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: VacuumGripperTwin_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
VacuumGripperTwin_deleteDeSer["__class"] = "ftdt.commands.VacuumGripperTwin_deleteDeSer";




import { VacuumGripperTwin_delete } from 'ftdt/commands/VacuumGripperTwin_delete';


import { VacuumGripperTwinDeSer } from 'ftdt/VacuumGripperTwinDeSer';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';

