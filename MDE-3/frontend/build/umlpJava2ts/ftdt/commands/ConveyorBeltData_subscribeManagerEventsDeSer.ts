/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltData_subscribeManagerEventsDeSer extends CommandDeSer<ConveyorBeltData_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltData_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltData_subscribeManagerEvents());
    }

    public buildJson(command: ConveyorBeltData_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
ConveyorBeltData_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.ConveyorBeltData_subscribeManagerEventsDeSer";




import { ConveyorBeltData_subscribeManagerEvents } from 'ftdt/commands/ConveyorBeltData_subscribeManagerEvents';

