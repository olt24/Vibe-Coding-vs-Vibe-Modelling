/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConveyorBelt_deleteDeSer extends CommandDeSer<SimConveyorBelt_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimConveyorBelt_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConveyorBelt_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimConveyorBelt_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimConveyorBelt_deleteDeSer["__class"] = "dtps.commands.SimConveyorBelt_deleteDeSer";




import { SimConveyorBelt_delete } from 'dtps/commands/SimConveyorBelt_delete';


import { SimConveyorBeltDeSer } from 'dtps/SimConveyorBeltDeSer';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';

