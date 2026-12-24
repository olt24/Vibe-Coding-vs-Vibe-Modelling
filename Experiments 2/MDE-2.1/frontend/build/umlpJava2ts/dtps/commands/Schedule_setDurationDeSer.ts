/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_setDurationDeSer extends CommandDeSer<Schedule_setDuration> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_setDuration | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_setDuration(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["duration"]));
    }

    public buildJson(command: Schedule_setDuration, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("duration", command.getDuration());
    }
}
Schedule_setDurationDeSer["__class"] = "dtps.commands.Schedule_setDurationDeSer";




import { Schedule_setDuration } from 'dtps/commands/Schedule_setDuration';

