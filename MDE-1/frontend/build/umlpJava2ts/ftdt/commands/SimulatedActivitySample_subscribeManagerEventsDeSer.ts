/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedActivitySample_subscribeManagerEventsDeSer extends CommandDeSer<SimulatedActivitySample_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedActivitySample_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedActivitySample_subscribeManagerEvents());
    }

    public buildJson(command: SimulatedActivitySample_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimulatedActivitySample_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.SimulatedActivitySample_subscribeManagerEventsDeSer";




import { SimulatedActivitySample_subscribeManagerEvents } from 'ftdt/commands/SimulatedActivitySample_subscribeManagerEvents';

