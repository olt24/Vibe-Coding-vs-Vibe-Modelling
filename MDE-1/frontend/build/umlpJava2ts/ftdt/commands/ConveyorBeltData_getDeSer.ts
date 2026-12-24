/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltData_getDeSer extends CommandDeSer<ConveyorBeltData_get> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltData_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltData_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: ConveyorBeltData_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
ConveyorBeltData_getDeSer["__class"] = "ftdt.commands.ConveyorBeltData_getDeSer";




import { ConveyorBeltData_get } from 'ftdt/commands/ConveyorBeltData_get';

