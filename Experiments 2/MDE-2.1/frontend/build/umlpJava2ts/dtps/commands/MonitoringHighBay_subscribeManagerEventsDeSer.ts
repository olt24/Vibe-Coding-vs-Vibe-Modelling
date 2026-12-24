/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_subscribeManagerEventsDeSer extends CommandDeSer<MonitoringHighBay_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_subscribeManagerEvents());
    }

    public buildJson(command: MonitoringHighBay_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MonitoringHighBay_subscribeManagerEventsDeSer["__class"] = "dtps.commands.MonitoringHighBay_subscribeManagerEventsDeSer";




import { MonitoringHighBay_subscribeManagerEvents } from 'dtps/commands/MonitoringHighBay_subscribeManagerEvents';

