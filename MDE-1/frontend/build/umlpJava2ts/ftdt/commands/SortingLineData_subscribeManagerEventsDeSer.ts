/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineData_subscribeManagerEventsDeSer extends CommandDeSer<SortingLineData_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineData_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineData_subscribeManagerEvents());
    }

    public buildJson(command: SortingLineData_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SortingLineData_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.SortingLineData_subscribeManagerEventsDeSer";




import { SortingLineData_subscribeManagerEvents } from 'ftdt/commands/SortingLineData_subscribeManagerEvents';

