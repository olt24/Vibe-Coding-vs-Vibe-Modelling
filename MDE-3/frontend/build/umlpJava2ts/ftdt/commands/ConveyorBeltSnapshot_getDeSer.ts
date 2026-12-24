/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshot_getDeSer extends CommandDeSer<ConveyorBeltSnapshot_get> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltSnapshot_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltSnapshot_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: ConveyorBeltSnapshot_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
ConveyorBeltSnapshot_getDeSer["__class"] = "ftdt.commands.ConveyorBeltSnapshot_getDeSer";




import { ConveyorBeltSnapshot_get } from 'ftdt/commands/ConveyorBeltSnapshot_get';

