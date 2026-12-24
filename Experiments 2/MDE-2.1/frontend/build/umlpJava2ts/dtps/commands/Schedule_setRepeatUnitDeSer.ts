/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_setRepeatUnitDeSer extends CommandDeSer<Schedule_setRepeatUnit> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_setRepeatUnit | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_setRepeatUnit(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>ScheduleRepeatUnit[/* getValue *//* getAsJsonString *//* getMember */jsonObject["repeatUnit"]]));
    }

    public buildJson(command: Schedule_setRepeatUnit, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("repeatUnit", /* Enum.name */ScheduleRepeatUnit[command.getRepeatUnit()]);
    }
}
Schedule_setRepeatUnitDeSer["__class"] = "dtps.commands.Schedule_setRepeatUnitDeSer";




import { Schedule_setRepeatUnit } from 'dtps/commands/Schedule_setRepeatUnit';


import { ScheduleRepeatUnit } from 'dtps/ScheduleRepeatUnit';

