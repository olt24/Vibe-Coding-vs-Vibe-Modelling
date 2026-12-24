/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshot_subscribeManagerEventsDeSer extends CommandDeSer<ConveyorBeltSnapshot_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltSnapshot_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltSnapshot_subscribeManagerEvents());
    }

    public buildJson(command: ConveyorBeltSnapshot_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
ConveyorBeltSnapshot_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.ConveyorBeltSnapshot_subscribeManagerEventsDeSer";




import { ConveyorBeltSnapshot_subscribeManagerEvents } from 'ftdt/commands/ConveyorBeltSnapshot_subscribeManagerEvents';

