/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setTotalEnergyDeSer extends CommandDeSer<SimulationRun_setTotalEnergy> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setTotalEnergy | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setTotalEnergy(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["totalEnergy"]));
    }

    public buildJson(command: SimulationRun_setTotalEnergy, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("totalEnergy", command.getTotalEnergy());
    }
}
SimulationRun_setTotalEnergyDeSer["__class"] = "ftdt.commands.SimulationRun_setTotalEnergyDeSer";




import { SimulationRun_setTotalEnergy } from 'ftdt/commands/SimulationRun_setTotalEnergy';

