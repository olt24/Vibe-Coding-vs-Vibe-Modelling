/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SchedulingService_subscribeManagerEventsDeSer extends CommandDeSer<SchedulingService_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SchedulingService_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SchedulingService_subscribeManagerEvents());
    }

    public buildJson(command: SchedulingService_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SchedulingService_subscribeManagerEventsDeSer["__class"] = "dtps.commands.SchedulingService_subscribeManagerEventsDeSer";




import { SchedulingService_subscribeManagerEvents } from 'dtps/commands/SchedulingService_subscribeManagerEvents';

