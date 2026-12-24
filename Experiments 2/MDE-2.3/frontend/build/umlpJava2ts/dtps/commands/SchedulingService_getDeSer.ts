/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SchedulingService_getDeSer extends CommandDeSer<SchedulingService_get> {
    async fromJsonObject(jsonObject: any): Promise<(SchedulingService_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SchedulingService_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SchedulingService_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SchedulingService_getDeSer["__class"] = "dtps.commands.SchedulingService_getDeSer";




import { SchedulingService_get } from 'dtps/commands/SchedulingService_get';

