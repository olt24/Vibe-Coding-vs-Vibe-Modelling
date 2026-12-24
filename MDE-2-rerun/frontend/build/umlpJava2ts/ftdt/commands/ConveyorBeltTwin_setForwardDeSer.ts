/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltTwin_setForwardDeSer extends CommandDeSer<ConveyorBeltTwin_setForward> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltTwin_setForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltTwin_setForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["forward"]));
    }

    public buildJson(command: ConveyorBeltTwin_setForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("forward", command.isForward());
    }
}
ConveyorBeltTwin_setForwardDeSer["__class"] = "ftdt.commands.ConveyorBeltTwin_setForwardDeSer";




import { ConveyorBeltTwin_setForward } from 'ftdt/commands/ConveyorBeltTwin_setForward';

