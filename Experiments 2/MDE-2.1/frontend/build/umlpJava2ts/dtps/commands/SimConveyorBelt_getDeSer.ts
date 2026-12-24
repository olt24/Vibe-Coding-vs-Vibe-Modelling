/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConveyorBelt_getDeSer extends CommandDeSer<SimConveyorBelt_get> {
    async fromJsonObject(jsonObject: any): Promise<(SimConveyorBelt_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConveyorBelt_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimConveyorBelt_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimConveyorBelt_getDeSer["__class"] = "dtps.commands.SimConveyorBelt_getDeSer";




import { SimConveyorBelt_get } from 'dtps/commands/SimConveyorBelt_get';

