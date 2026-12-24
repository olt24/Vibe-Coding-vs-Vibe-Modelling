/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimVacuumGripper_deleteDeSer extends CommandDeSer<SimVacuumGripper_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimVacuumGripper_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimVacuumGripper_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimVacuumGripper_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimVacuumGripper_deleteDeSer["__class"] = "dtps.commands.SimVacuumGripper_deleteDeSer";




import { SimVacuumGripper_delete } from 'dtps/commands/SimVacuumGripper_delete';


import { SimVacuumGripperDeSer } from 'dtps/SimVacuumGripperDeSer';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';

