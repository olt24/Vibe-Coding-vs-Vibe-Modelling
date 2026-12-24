/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_subscribeManagerEventsDeSer extends CommandDeSer<HighBaySnapshot_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_subscribeManagerEvents());
    }

    public buildJson(command: HighBaySnapshot_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
HighBaySnapshot_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.HighBaySnapshot_subscribeManagerEventsDeSer";




import { HighBaySnapshot_subscribeManagerEvents } from 'ftdt/commands/HighBaySnapshot_subscribeManagerEvents';

