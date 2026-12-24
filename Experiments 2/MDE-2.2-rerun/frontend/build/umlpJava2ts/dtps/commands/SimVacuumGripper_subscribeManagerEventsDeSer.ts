/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimVacuumGripper_subscribeManagerEventsDeSer extends CommandDeSer<SimVacuumGripper_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimVacuumGripper_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimVacuumGripper_subscribeManagerEvents());
    }

    public buildJson(command: SimVacuumGripper_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimVacuumGripper_subscribeManagerEventsDeSer["__class"] = "dtps.commands.SimVacuumGripper_subscribeManagerEventsDeSer";




import { SimVacuumGripper_subscribeManagerEvents } from 'dtps/commands/SimVacuumGripper_subscribeManagerEvents';

