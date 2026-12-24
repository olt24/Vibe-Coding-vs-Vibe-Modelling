/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimSortingLine_deleteDeSer extends CommandDeSer<SimSortingLine_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimSortingLine_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimSortingLine_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimSortingLine_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimSortingLine_deleteDeSer["__class"] = "dtps.commands.SimSortingLine_deleteDeSer";




import { SimSortingLine_delete } from 'dtps/commands/SimSortingLine_delete';


import { SimSortingLineDeSer } from 'dtps/SimSortingLineDeSer';


import { SimSortingLine } from 'dtps/SimSortingLine';

