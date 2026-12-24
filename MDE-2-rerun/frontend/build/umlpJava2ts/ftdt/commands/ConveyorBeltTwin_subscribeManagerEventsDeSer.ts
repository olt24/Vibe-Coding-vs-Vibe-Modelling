/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltTwin_subscribeManagerEventsDeSer extends CommandDeSer<ConveyorBeltTwin_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltTwin_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltTwin_subscribeManagerEvents());
    }

    public buildJson(command: ConveyorBeltTwin_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
ConveyorBeltTwin_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.ConveyorBeltTwin_subscribeManagerEventsDeSer";




import { ConveyorBeltTwin_subscribeManagerEvents } from 'ftdt/commands/ConveyorBeltTwin_subscribeManagerEvents';

