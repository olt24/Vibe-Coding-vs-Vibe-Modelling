/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot_createDeSer extends CommandDeSer<VacuumGripperSnapshot_create> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperSnapshot_create | null)> {
        const o: (VacuumGripperSnapshot | null) = await new VacuumGripperSnapshotDeSer().deserialize(/* getObjectMember */jsonObject["vacuumGripperSnapshot"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperSnapshot_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: VacuumGripperSnapshot_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("vacuumGripperSnapshot", (await new VacuumGripperSnapshotDeSer().serialize(command.getVacuumGripperSnapshot())));
    }
}
VacuumGripperSnapshot_createDeSer["__class"] = "ftdt.commands.VacuumGripperSnapshot_createDeSer";




import { VacuumGripperSnapshot_create } from 'ftdt/commands/VacuumGripperSnapshot_create';


import { VacuumGripperSnapshotDeSer } from 'ftdt/VacuumGripperSnapshotDeSer';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';

