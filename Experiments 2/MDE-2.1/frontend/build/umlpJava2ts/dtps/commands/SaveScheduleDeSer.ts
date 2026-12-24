/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SaveScheduleDeSer extends CommandDeSer<SaveSchedule> {
    async fromJsonObject(jsonObject: any): Promise<(SaveSchedule | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SaveSchedule(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["scheduleGemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["description"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["machine"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["startDate"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["startTimeOfDay"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["duration"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["durationUnit"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["repeatEvery"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["repeatUnit"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["applyToMonitoring"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["timePicked"]));
    }

    public buildJson(command: SaveSchedule, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("scheduleGemId", command.getScheduleGemId());
        jsonPrinter.member("description", command.getDescription());
        jsonPrinter.member("machine", command.getMachine());
        jsonPrinter.member("startDate", command.getStartDate());
        jsonPrinter.member("startTimeOfDay", command.getStartTimeOfDay());
        jsonPrinter.member("duration", command.getDuration());
        jsonPrinter.member("durationUnit", command.getDurationUnit());
        jsonPrinter.member("repeatEvery", command.getRepeatEvery());
        jsonPrinter.member("repeatUnit", command.getRepeatUnit());
        jsonPrinter.member("applyToMonitoring", command.isApplyToMonitoring());
        jsonPrinter.member("timePicked", command.isTimePicked());
    }
}
SaveScheduleDeSer["__class"] = "dtps.commands.SaveScheduleDeSer";




import { SaveSchedule } from 'dtps/commands/SaveSchedule';

