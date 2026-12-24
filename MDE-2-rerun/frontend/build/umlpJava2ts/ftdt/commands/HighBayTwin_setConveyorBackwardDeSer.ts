/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayTwin_setConveyorBackwardDeSer extends CommandDeSer<HighBayTwin_setConveyorBackward> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayTwin_setConveyorBackward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayTwin_setConveyorBackward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["conveyorBackward"]));
    }

    public buildJson(command: HighBayTwin_setConveyorBackward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("conveyorBackward", command.isConveyorBackward());
    }
}
HighBayTwin_setConveyorBackwardDeSer["__class"] = "ftdt.commands.HighBayTwin_setConveyorBackwardDeSer";




import { HighBayTwin_setConveyorBackward } from 'ftdt/commands/HighBayTwin_setConveyorBackward';

