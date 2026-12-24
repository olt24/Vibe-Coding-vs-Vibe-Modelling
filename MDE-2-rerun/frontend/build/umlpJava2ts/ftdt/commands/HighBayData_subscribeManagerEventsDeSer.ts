/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayData_subscribeManagerEventsDeSer extends CommandDeSer<HighBayData_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayData_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayData_subscribeManagerEvents());
    }

    public buildJson(command: HighBayData_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
HighBayData_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.HighBayData_subscribeManagerEventsDeSer";




import { HighBayData_subscribeManagerEvents } from 'ftdt/commands/HighBayData_subscribeManagerEvents';

