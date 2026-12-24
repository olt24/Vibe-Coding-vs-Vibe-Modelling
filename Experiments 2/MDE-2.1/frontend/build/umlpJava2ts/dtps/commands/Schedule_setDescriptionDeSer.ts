/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_setDescriptionDeSer extends CommandDeSer<Schedule_setDescription> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_setDescription | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_setDescription(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["description"]));
    }

    public buildJson(command: Schedule_setDescription, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("description", command.getDescription());
    }
}
Schedule_setDescriptionDeSer["__class"] = "dtps.commands.Schedule_setDescriptionDeSer";




import { Schedule_setDescription } from 'dtps/commands/Schedule_setDescription';

