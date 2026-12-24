/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_subscribeManagerEventsDeSer extends CommandDeSer<SimConfig_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_subscribeManagerEvents());
    }

    public buildJson(command: SimConfig_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimConfig_subscribeManagerEventsDeSer["__class"] = "dtps.commands.SimConfig_subscribeManagerEventsDeSer";




import { SimConfig_subscribeManagerEvents } from 'dtps/commands/SimConfig_subscribeManagerEvents';

