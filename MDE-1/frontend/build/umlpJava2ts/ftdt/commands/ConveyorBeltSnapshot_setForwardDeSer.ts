/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshot_setForwardDeSer extends CommandDeSer<ConveyorBeltSnapshot_setForward> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltSnapshot_setForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltSnapshot_setForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["forward"]));
    }

    public buildJson(command: ConveyorBeltSnapshot_setForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("forward", command.isForward());
    }
}
ConveyorBeltSnapshot_setForwardDeSer["__class"] = "ftdt.commands.ConveyorBeltSnapshot_setForwardDeSer";




import { ConveyorBeltSnapshot_setForward } from 'ftdt/commands/ConveyorBeltSnapshot_setForward';

