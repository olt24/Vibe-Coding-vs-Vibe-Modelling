/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMultiProcessing_subscribeManagerEventsDeSer extends CommandDeSer<SimMultiProcessing_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimMultiProcessing_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMultiProcessing_subscribeManagerEvents());
    }

    public buildJson(command: SimMultiProcessing_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimMultiProcessing_subscribeManagerEventsDeSer["__class"] = "dtps.commands.SimMultiProcessing_subscribeManagerEventsDeSer";




import { SimMultiProcessing_subscribeManagerEvents } from 'dtps/commands/SimMultiProcessing_subscribeManagerEvents';

