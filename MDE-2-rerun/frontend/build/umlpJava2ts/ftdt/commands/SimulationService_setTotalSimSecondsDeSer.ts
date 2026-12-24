/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setTotalSimSecondsDeSer extends CommandDeSer<SimulationService_setTotalSimSeconds> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setTotalSimSeconds | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setTotalSimSeconds(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["totalSimSeconds"]));
    }

    public buildJson(command: SimulationService_setTotalSimSeconds, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("totalSimSeconds", command.getTotalSimSeconds());
    }
}
SimulationService_setTotalSimSecondsDeSer["__class"] = "ftdt.commands.SimulationService_setTotalSimSecondsDeSer";




import { SimulationService_setTotalSimSeconds } from 'ftdt/commands/SimulationService_setTotalSimSeconds';

