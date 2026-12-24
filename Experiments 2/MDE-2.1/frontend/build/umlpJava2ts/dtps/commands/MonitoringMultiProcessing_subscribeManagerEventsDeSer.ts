/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_subscribeManagerEventsDeSer extends CommandDeSer<MonitoringMultiProcessing_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_subscribeManagerEvents());
    }

    public buildJson(command: MonitoringMultiProcessing_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MonitoringMultiProcessing_subscribeManagerEventsDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_subscribeManagerEventsDeSer";




import { MonitoringMultiProcessing_subscribeManagerEvents } from 'dtps/commands/MonitoringMultiProcessing_subscribeManagerEvents';

