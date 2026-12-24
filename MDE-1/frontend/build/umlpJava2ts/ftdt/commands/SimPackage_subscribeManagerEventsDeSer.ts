/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimPackage_subscribeManagerEventsDeSer extends CommandDeSer<SimPackage_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimPackage_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimPackage_subscribeManagerEvents());
    }

    public buildJson(command: SimPackage_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimPackage_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.SimPackage_subscribeManagerEventsDeSer";




import { SimPackage_subscribeManagerEvents } from 'ftdt/commands/SimPackage_subscribeManagerEvents';

