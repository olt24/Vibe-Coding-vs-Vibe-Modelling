/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class CreateScheduleDeSer extends CommandDeSer<CreateSchedule> {
    async fromJsonObject(jsonObject: any): Promise<(CreateSchedule | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new CreateSchedule(/* getValue *//* getAsJsonString *//* getMember */jsonObject["description"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["machine"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["startDate"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["duration"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["durationUnit"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["repeatEvery"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["repeatUnit"]));
    }

    public buildJson(command: CreateSchedule, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("description", command.getDescription());
        jsonPrinter.member("machine", command.getMachine());
        jsonPrinter.member("startDate", command.getStartDate());
        jsonPrinter.member("duration", command.getDuration());
        jsonPrinter.member("durationUnit", command.getDurationUnit());
        jsonPrinter.member("repeatEvery", command.getRepeatEvery());
        jsonPrinter.member("repeatUnit", command.getRepeatUnit());
    }
}
CreateScheduleDeSer["__class"] = "dtps.commands.CreateScheduleDeSer";




import { CreateSchedule } from 'dtps/commands/CreateSchedule';

