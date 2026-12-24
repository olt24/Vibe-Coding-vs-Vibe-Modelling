/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_subscribeManagerEventsDeSer extends CommandDeSer<SimHighBay_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_subscribeManagerEvents());
    }

    public buildJson(command: SimHighBay_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimHighBay_subscribeManagerEventsDeSer["__class"] = "dtps.commands.SimHighBay_subscribeManagerEventsDeSer";




import { SimHighBay_subscribeManagerEvents } from 'dtps/commands/SimHighBay_subscribeManagerEvents';

