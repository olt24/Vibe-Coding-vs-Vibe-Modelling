/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setPackageOrderDeSer extends CommandDeSer<SimConfig_setPackageOrder> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setPackageOrder | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setPackageOrder(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>SimPackageOrder[/* getValue *//* getAsJsonString *//* getMember */jsonObject["packageOrder"]]));
    }

    public buildJson(command: SimConfig_setPackageOrder, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("packageOrder", /* Enum.name */SimPackageOrder[command.getPackageOrder()]);
    }
}
SimConfig_setPackageOrderDeSer["__class"] = "dtps.commands.SimConfig_setPackageOrderDeSer";




import { SimConfig_setPackageOrder } from 'dtps/commands/SimConfig_setPackageOrder';


import { SimPackageOrder } from 'dtps/SimPackageOrder';

