/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class GlobalStats_subscribeManagerEventsDeSer extends CommandDeSer<GlobalStats_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(GlobalStats_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new GlobalStats_subscribeManagerEvents());
    }

    public buildJson(command: GlobalStats_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
GlobalStats_subscribeManagerEventsDeSer["__class"] = "dtps.commands.GlobalStats_subscribeManagerEventsDeSer";




import { GlobalStats_subscribeManagerEvents } from 'dtps/commands/GlobalStats_subscribeManagerEvents';

