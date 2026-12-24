/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_deleteDeSer extends CommandDeSer<MonitoringSortingLine_delete> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MonitoringSortingLine_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MonitoringSortingLine_deleteDeSer["__class"] = "dtps.commands.MonitoringSortingLine_deleteDeSer";




import { MonitoringSortingLine_delete } from 'dtps/commands/MonitoringSortingLine_delete';


import { MonitoringSortingLineDeSer } from 'dtps/MonitoringSortingLineDeSer';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';

