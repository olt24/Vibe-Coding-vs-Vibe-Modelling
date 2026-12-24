/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineSnapshot_setConveyorRunningDeSer extends CommandDeSer<SortingLineSnapshot_setConveyorRunning> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineSnapshot_setConveyorRunning | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineSnapshot_setConveyorRunning(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["conveyorRunning"]));
    }

    public buildJson(command: SortingLineSnapshot_setConveyorRunning, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("conveyorRunning", command.isConveyorRunning());
    }
}
SortingLineSnapshot_setConveyorRunningDeSer["__class"] = "ftdt.commands.SortingLineSnapshot_setConveyorRunningDeSer";




import { SortingLineSnapshot_setConveyorRunning } from 'ftdt/commands/SortingLineSnapshot_setConveyorRunning';

