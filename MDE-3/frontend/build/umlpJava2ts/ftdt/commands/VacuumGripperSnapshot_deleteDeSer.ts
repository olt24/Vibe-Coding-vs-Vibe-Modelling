/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot_deleteDeSer extends CommandDeSer<VacuumGripperSnapshot_delete> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperSnapshot_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperSnapshot_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: VacuumGripperSnapshot_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
VacuumGripperSnapshot_deleteDeSer["__class"] = "ftdt.commands.VacuumGripperSnapshot_deleteDeSer";




import { VacuumGripperSnapshot_delete } from 'ftdt/commands/VacuumGripperSnapshot_delete';


import { VacuumGripperSnapshotDeSer } from 'ftdt/VacuumGripperSnapshotDeSer';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';

