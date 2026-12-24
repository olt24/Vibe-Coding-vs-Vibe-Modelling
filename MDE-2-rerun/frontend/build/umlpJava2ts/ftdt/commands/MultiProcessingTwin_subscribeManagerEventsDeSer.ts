/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingTwin_subscribeManagerEventsDeSer extends CommandDeSer<MultiProcessingTwin_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingTwin_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingTwin_subscribeManagerEvents());
    }

    public buildJson(command: MultiProcessingTwin_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MultiProcessingTwin_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.MultiProcessingTwin_subscribeManagerEventsDeSer";




import { MultiProcessingTwin_subscribeManagerEvents } from 'ftdt/commands/MultiProcessingTwin_subscribeManagerEvents';

