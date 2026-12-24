/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimVacuumGripper_createDeSer extends CommandDeSer<SimVacuumGripper_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimVacuumGripper_create | null)> {
        const o: (SimVacuumGripper | null) = await new SimVacuumGripperDeSer().deserialize(/* getObjectMember */jsonObject["simVacuumGripper"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimVacuumGripper_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimVacuumGripper_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simVacuumGripper", (await new SimVacuumGripperDeSer().serialize(command.getSimVacuumGripper())));
    }
}
SimVacuumGripper_createDeSer["__class"] = "dtps.commands.SimVacuumGripper_createDeSer";




import { SimVacuumGripper_create } from 'dtps/commands/SimVacuumGripper_create';


import { SimVacuumGripperDeSer } from 'dtps/SimVacuumGripperDeSer';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';

