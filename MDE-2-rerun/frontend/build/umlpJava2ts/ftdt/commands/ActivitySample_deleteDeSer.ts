/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ActivitySample_deleteDeSer extends CommandDeSer<ActivitySample_delete> {
    async fromJsonObject(jsonObject: any): Promise<(ActivitySample_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ActivitySample_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: ActivitySample_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
ActivitySample_deleteDeSer["__class"] = "ftdt.commands.ActivitySample_deleteDeSer";




import { ActivitySample_delete } from 'ftdt/commands/ActivitySample_delete';


import { ActivitySampleDeSer } from 'ftdt/ActivitySampleDeSer';


import { ActivitySample } from 'ftdt/ActivitySample';

