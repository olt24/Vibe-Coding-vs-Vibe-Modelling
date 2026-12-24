/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_subscribeManagerEventsDeSer extends CommandDeSer<MultiProcessingSnapshot_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_subscribeManagerEvents());
    }

    public buildJson(command: MultiProcessingSnapshot_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MultiProcessingSnapshot_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_subscribeManagerEventsDeSer";




import { MultiProcessingSnapshot_subscribeManagerEvents } from 'ftdt/commands/MultiProcessingSnapshot_subscribeManagerEvents';

