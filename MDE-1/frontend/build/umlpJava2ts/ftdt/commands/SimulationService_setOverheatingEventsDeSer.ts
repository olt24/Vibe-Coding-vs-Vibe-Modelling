/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setOverheatingEventsDeSer extends CommandDeSer<SimulationService_setOverheatingEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setOverheatingEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setOverheatingEvents(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["overheatingEvents"]));
    }

    public buildJson(command: SimulationService_setOverheatingEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("overheatingEvents", command.getOverheatingEvents());
    }
}
SimulationService_setOverheatingEventsDeSer["__class"] = "ftdt.commands.SimulationService_setOverheatingEventsDeSer";




import { SimulationService_setOverheatingEvents } from 'ftdt/commands/SimulationService_setOverheatingEvents';

