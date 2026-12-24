/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationParameters_getDeSer extends CommandDeSer<SimulationParameters_get> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationParameters_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationParameters_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimulationParameters_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimulationParameters_getDeSer["__class"] = "ftdt.commands.SimulationParameters_getDeSer";




import { SimulationParameters_get } from 'ftdt/commands/SimulationParameters_get';

