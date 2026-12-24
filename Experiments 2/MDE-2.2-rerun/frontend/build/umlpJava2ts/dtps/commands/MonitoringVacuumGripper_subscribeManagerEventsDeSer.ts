/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_subscribeManagerEventsDeSer extends CommandDeSer<MonitoringVacuumGripper_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_subscribeManagerEvents());
    }

    public buildJson(command: MonitoringVacuumGripper_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MonitoringVacuumGripper_subscribeManagerEventsDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_subscribeManagerEventsDeSer";




import { MonitoringVacuumGripper_subscribeManagerEvents } from 'dtps/commands/MonitoringVacuumGripper_subscribeManagerEvents';

