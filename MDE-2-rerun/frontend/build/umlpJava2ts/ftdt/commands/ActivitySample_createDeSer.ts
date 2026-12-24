/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ActivitySample_createDeSer extends CommandDeSer<ActivitySample_create> {
    async fromJsonObject(jsonObject: any): Promise<(ActivitySample_create | null)> {
        const o: (ActivitySample | null) = await new ActivitySampleDeSer().deserialize(/* getObjectMember */jsonObject["activitySample"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ActivitySample_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: ActivitySample_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("activitySample", (await new ActivitySampleDeSer().serialize(command.getActivitySample())));
    }
}
ActivitySample_createDeSer["__class"] = "ftdt.commands.ActivitySample_createDeSer";




import { ActivitySample_create } from 'ftdt/commands/ActivitySample_create';


import { ActivitySampleDeSer } from 'ftdt/ActivitySampleDeSer';


import { ActivitySample } from 'ftdt/ActivitySample';

