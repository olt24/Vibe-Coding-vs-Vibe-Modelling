/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConveyorBelt_setActionLogDeSer extends CommandDeSer<SimConveyorBelt_setActionLog> {
    async fromJsonObject(jsonObject: any): Promise<(SimConveyorBelt_setActionLog | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConveyorBelt_setActionLog(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["actionLog"]));
    }

    public buildJson(command: SimConveyorBelt_setActionLog, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actionLog", command.getActionLog());
    }
}
SimConveyorBelt_setActionLogDeSer["__class"] = "dtps.commands.SimConveyorBelt_setActionLogDeSer";




import { SimConveyorBelt_setActionLog } from 'dtps/commands/SimConveyorBelt_setActionLog';

