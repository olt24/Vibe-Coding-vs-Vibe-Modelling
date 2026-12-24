/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineSnapshot_subscribeManagerEventsDeSer extends CommandDeSer<SortingLineSnapshot_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineSnapshot_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineSnapshot_subscribeManagerEvents());
    }

    public buildJson(command: SortingLineSnapshot_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SortingLineSnapshot_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.SortingLineSnapshot_subscribeManagerEventsDeSer";




import { SortingLineSnapshot_subscribeManagerEvents } from 'ftdt/commands/SortingLineSnapshot_subscribeManagerEvents';

