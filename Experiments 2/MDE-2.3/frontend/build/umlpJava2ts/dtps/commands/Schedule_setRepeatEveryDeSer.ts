/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_setRepeatEveryDeSer extends CommandDeSer<Schedule_setRepeatEvery> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_setRepeatEvery | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_setRepeatEvery(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["repeatEvery"]));
    }

    public buildJson(command: Schedule_setRepeatEvery, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("repeatEvery", command.getRepeatEvery());
    }
}
Schedule_setRepeatEveryDeSer["__class"] = "dtps.commands.Schedule_setRepeatEveryDeSer";




import { Schedule_setRepeatEvery } from 'dtps/commands/Schedule_setRepeatEvery';

