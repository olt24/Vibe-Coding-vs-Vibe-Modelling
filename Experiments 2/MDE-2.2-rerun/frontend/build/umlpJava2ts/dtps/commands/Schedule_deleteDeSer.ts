/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_deleteDeSer extends CommandDeSer<Schedule_delete> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: Schedule_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
Schedule_deleteDeSer["__class"] = "dtps.commands.Schedule_deleteDeSer";




import { Schedule_delete } from 'dtps/commands/Schedule_delete';


import { ScheduleDeSer } from 'dtps/ScheduleDeSer';


import { Schedule } from 'dtps/Schedule';

