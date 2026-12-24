/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_setStartTimeDeSer extends CommandDeSer<Schedule_setStartTime> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_setStartTime | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_setStartTime(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["startTime"]));
    }

    public buildJson(command: Schedule_setStartTime, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("startTime", command.getStartTime());
    }
}
Schedule_setStartTimeDeSer["__class"] = "dtps.commands.Schedule_setStartTimeDeSer";




import { Schedule_setStartTime } from 'dtps/commands/Schedule_setStartTime';

