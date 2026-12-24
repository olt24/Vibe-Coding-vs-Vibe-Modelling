/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMachine_subscribeManagerEventsDeSer extends CommandDeSer<MonitoringMachine_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMachine_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMachine_subscribeManagerEvents());
    }

    public buildJson(command: MonitoringMachine_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MonitoringMachine_subscribeManagerEventsDeSer["__class"] = "dtps.commands.MonitoringMachine_subscribeManagerEventsDeSer";




import { MonitoringMachine_subscribeManagerEvents } from 'dtps/commands/MonitoringMachine_subscribeManagerEvents';

