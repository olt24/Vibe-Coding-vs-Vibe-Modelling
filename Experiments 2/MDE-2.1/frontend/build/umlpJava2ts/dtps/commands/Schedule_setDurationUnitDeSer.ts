/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_setDurationUnitDeSer extends CommandDeSer<Schedule_setDurationUnit> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_setDurationUnit | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_setDurationUnit(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>ScheduleDurationUnit[/* getValue *//* getAsJsonString *//* getMember */jsonObject["durationUnit"]]));
    }

    public buildJson(command: Schedule_setDurationUnit, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("durationUnit", /* Enum.name */ScheduleDurationUnit[command.getDurationUnit()]);
    }
}
Schedule_setDurationUnitDeSer["__class"] = "dtps.commands.Schedule_setDurationUnitDeSer";




import { Schedule_setDurationUnit } from 'dtps/commands/Schedule_setDurationUnit';


import { ScheduleDurationUnit } from 'dtps/ScheduleDurationUnit';

