/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SchedulingService_deleteDeSer extends CommandDeSer<SchedulingService_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SchedulingService_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SchedulingService_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SchedulingService_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SchedulingService_deleteDeSer["__class"] = "dtps.commands.SchedulingService_deleteDeSer";




import { SchedulingService_delete } from 'dtps/commands/SchedulingService_delete';


import { SchedulingServiceDeSer } from 'dtps/SchedulingServiceDeSer';


import { SchedulingService } from 'dtps/SchedulingService';

