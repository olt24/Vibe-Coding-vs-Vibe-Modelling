/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ActivitySample_subscribeManagerEventsDeSer extends CommandDeSer<ActivitySample_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(ActivitySample_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ActivitySample_subscribeManagerEvents());
    }

    public buildJson(command: ActivitySample_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
ActivitySample_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.ActivitySample_subscribeManagerEventsDeSer";




import { ActivitySample_subscribeManagerEvents } from 'ftdt/commands/ActivitySample_subscribeManagerEvents';

