/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setRunActiveDeSer extends CommandDeSer<SimulationService_setRunActive> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setRunActive | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setRunActive(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["runActive"]));
    }

    public buildJson(command: SimulationService_setRunActive, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("runActive", command.isRunActive());
    }
}
SimulationService_setRunActiveDeSer["__class"] = "ftdt.commands.SimulationService_setRunActiveDeSer";




import { SimulationService_setRunActive } from 'ftdt/commands/SimulationService_setRunActive';

