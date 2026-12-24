/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimSortingLine_subscribeManagerEventsDeSer extends CommandDeSer<SimSortingLine_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimSortingLine_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimSortingLine_subscribeManagerEvents());
    }

    public buildJson(command: SimSortingLine_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimSortingLine_subscribeManagerEventsDeSer["__class"] = "dtps.commands.SimSortingLine_subscribeManagerEventsDeSer";




import { SimSortingLine_subscribeManagerEvents } from 'dtps/commands/SimSortingLine_subscribeManagerEvents';

