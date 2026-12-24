/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_setConveyorForwardDeSer extends CommandDeSer<HighBaySnapshot_setConveyorForward> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_setConveyorForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_setConveyorForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["conveyorForward"]));
    }

    public buildJson(command: HighBaySnapshot_setConveyorForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("conveyorForward", command.isConveyorForward());
    }
}
HighBaySnapshot_setConveyorForwardDeSer["__class"] = "ftdt.commands.HighBaySnapshot_setConveyorForwardDeSer";




import { HighBaySnapshot_setConveyorForward } from 'ftdt/commands/HighBaySnapshot_setConveyorForward';

