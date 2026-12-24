/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class DeleteScheduleDeSer extends CommandDeSer<DeleteSchedule> {
    async fromJsonObject(jsonObject: any): Promise<(DeleteSchedule | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new DeleteSchedule(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["scheduleGemId"]));
    }

    public buildJson(command: DeleteSchedule, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("scheduleGemId", command.getScheduleGemId());
    }
}
DeleteScheduleDeSer["__class"] = "dtps.commands.DeleteScheduleDeSer";




import { DeleteSchedule } from 'dtps/commands/DeleteSchedule';

