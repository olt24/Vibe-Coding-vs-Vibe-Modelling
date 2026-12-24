/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayTwin_setConveyorForwardDeSer extends CommandDeSer<HighBayTwin_setConveyorForward> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayTwin_setConveyorForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayTwin_setConveyorForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["conveyorForward"]));
    }

    public buildJson(command: HighBayTwin_setConveyorForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("conveyorForward", command.isConveyorForward());
    }
}
HighBayTwin_setConveyorForwardDeSer["__class"] = "ftdt.commands.HighBayTwin_setConveyorForwardDeSer";




import { HighBayTwin_setConveyorForward } from 'ftdt/commands/HighBayTwin_setConveyorForward';

