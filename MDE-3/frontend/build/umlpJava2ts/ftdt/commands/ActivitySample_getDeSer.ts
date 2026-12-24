/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ActivitySample_getDeSer extends CommandDeSer<ActivitySample_get> {
    async fromJsonObject(jsonObject: any): Promise<(ActivitySample_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ActivitySample_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: ActivitySample_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
ActivitySample_getDeSer["__class"] = "ftdt.commands.ActivitySample_getDeSer";




import { ActivitySample_get } from 'ftdt/commands/ActivitySample_get';

