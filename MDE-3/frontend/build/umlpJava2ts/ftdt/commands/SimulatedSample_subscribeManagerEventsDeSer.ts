/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedSample_subscribeManagerEventsDeSer extends CommandDeSer<SimulatedSample_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedSample_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedSample_subscribeManagerEvents());
    }

    public buildJson(command: SimulatedSample_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimulatedSample_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.SimulatedSample_subscribeManagerEventsDeSer";




import { SimulatedSample_subscribeManagerEvents } from 'ftdt/commands/SimulatedSample_subscribeManagerEvents';

