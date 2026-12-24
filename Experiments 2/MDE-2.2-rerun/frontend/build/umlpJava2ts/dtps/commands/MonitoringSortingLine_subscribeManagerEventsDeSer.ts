/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_subscribeManagerEventsDeSer extends CommandDeSer<MonitoringSortingLine_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_subscribeManagerEvents());
    }

    public buildJson(command: MonitoringSortingLine_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MonitoringSortingLine_subscribeManagerEventsDeSer["__class"] = "dtps.commands.MonitoringSortingLine_subscribeManagerEventsDeSer";




import { MonitoringSortingLine_subscribeManagerEvents } from 'dtps/commands/MonitoringSortingLine_subscribeManagerEvents';

