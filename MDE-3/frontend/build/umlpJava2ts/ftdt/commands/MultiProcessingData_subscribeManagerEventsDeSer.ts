/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingData_subscribeManagerEventsDeSer extends CommandDeSer<MultiProcessingData_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingData_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingData_subscribeManagerEvents());
    }

    public buildJson(command: MultiProcessingData_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MultiProcessingData_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.MultiProcessingData_subscribeManagerEventsDeSer";




import { MultiProcessingData_subscribeManagerEvents } from 'ftdt/commands/MultiProcessingData_subscribeManagerEvents';

