/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_subscribeManagerEventsDeSer extends CommandDeSer<MonitoringConveyorBelt_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_subscribeManagerEvents());
    }

    public buildJson(command: MonitoringConveyorBelt_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MonitoringConveyorBelt_subscribeManagerEventsDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_subscribeManagerEventsDeSer";




import { MonitoringConveyorBelt_subscribeManagerEvents } from 'dtps/commands/MonitoringConveyorBelt_subscribeManagerEvents';

