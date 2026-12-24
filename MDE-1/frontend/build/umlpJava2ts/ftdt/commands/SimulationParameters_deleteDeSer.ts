/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationParameters_deleteDeSer extends CommandDeSer<SimulationParameters_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationParameters_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationParameters_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimulationParameters_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimulationParameters_deleteDeSer["__class"] = "ftdt.commands.SimulationParameters_deleteDeSer";




import { SimulationParameters_delete } from 'ftdt/commands/SimulationParameters_delete';


import { SimulationParametersDeSer } from 'ftdt/SimulationParametersDeSer';


import { SimulationParameters } from 'ftdt/SimulationParameters';

