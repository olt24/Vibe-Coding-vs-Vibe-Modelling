/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_subscribeManagerEventsDeSer extends CommandDeSer<Schedule_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_subscribeManagerEvents());
    }

    public buildJson(command: Schedule_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
Schedule_subscribeManagerEventsDeSer["__class"] = "dtps.commands.Schedule_subscribeManagerEventsDeSer";




import { Schedule_subscribeManagerEvents } from 'dtps/commands/Schedule_subscribeManagerEvents';

