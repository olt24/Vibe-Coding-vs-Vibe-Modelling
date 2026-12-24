/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineTwin_subscribeManagerEventsDeSer extends CommandDeSer<SortingLineTwin_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineTwin_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineTwin_subscribeManagerEvents());
    }

    public buildJson(command: SortingLineTwin_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SortingLineTwin_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.SortingLineTwin_subscribeManagerEventsDeSer";




import { SortingLineTwin_subscribeManagerEvents } from 'ftdt/commands/SortingLineTwin_subscribeManagerEvents';

