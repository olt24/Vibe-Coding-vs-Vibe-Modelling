/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperTwin_createDeSer extends CommandDeSer<VacuumGripperTwin_create> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperTwin_create | null)> {
        const o: (VacuumGripperTwin | null) = await new VacuumGripperTwinDeSer().deserialize(/* getObjectMember */jsonObject["vacuumGripperTwin"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperTwin_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: VacuumGripperTwin_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("vacuumGripperTwin", (await new VacuumGripperTwinDeSer().serialize(command.getVacuumGripperTwin())));
    }
}
VacuumGripperTwin_createDeSer["__class"] = "ftdt.commands.VacuumGripperTwin_createDeSer";




import { VacuumGripperTwin_create } from 'ftdt/commands/VacuumGripperTwin_create';


import { VacuumGripperTwinDeSer } from 'ftdt/VacuumGripperTwinDeSer';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';

