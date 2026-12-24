/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_setConveyorBackwardDeSer extends CommandDeSer<HighBaySnapshot_setConveyorBackward> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_setConveyorBackward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_setConveyorBackward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["conveyorBackward"]));
    }

    public buildJson(command: HighBaySnapshot_setConveyorBackward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("conveyorBackward", command.isConveyorBackward());
    }
}
HighBaySnapshot_setConveyorBackwardDeSer["__class"] = "ftdt.commands.HighBaySnapshot_setConveyorBackwardDeSer";




import { HighBaySnapshot_setConveyorBackward } from 'ftdt/commands/HighBaySnapshot_setConveyorBackward';

