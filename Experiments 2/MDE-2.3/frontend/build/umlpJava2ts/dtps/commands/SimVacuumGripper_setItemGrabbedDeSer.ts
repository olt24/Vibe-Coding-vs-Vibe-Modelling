/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimVacuumGripper_setItemGrabbedDeSer extends CommandDeSer<SimVacuumGripper_setItemGrabbed> {
    async fromJsonObject(jsonObject: any): Promise<(SimVacuumGripper_setItemGrabbed | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimVacuumGripper_setItemGrabbed(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["itemGrabbed"]));
    }

    public buildJson(command: SimVacuumGripper_setItemGrabbed, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("itemGrabbed", command.isItemGrabbed());
    }
}
SimVacuumGripper_setItemGrabbedDeSer["__class"] = "dtps.commands.SimVacuumGripper_setItemGrabbedDeSer";




import { SimVacuumGripper_setItemGrabbed } from 'dtps/commands/SimVacuumGripper_setItemGrabbed';

