/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltTwin_getDeSer extends CommandDeSer<ConveyorBeltTwin_get> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltTwin_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltTwin_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: ConveyorBeltTwin_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
ConveyorBeltTwin_getDeSer["__class"] = "ftdt.commands.ConveyorBeltTwin_getDeSer";




import { ConveyorBeltTwin_get } from 'ftdt/commands/ConveyorBeltTwin_get';

