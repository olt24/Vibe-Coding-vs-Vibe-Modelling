/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MachineResult_setEnergyDeSer extends CommandDeSer<MachineResult_setEnergy> {
    async fromJsonObject(jsonObject: any): Promise<(MachineResult_setEnergy | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MachineResult_setEnergy(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["energy"]));
    }

    public buildJson(command: MachineResult_setEnergy, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("energy", command.getEnergy());
    }
}
MachineResult_setEnergyDeSer["__class"] = "ftdt.commands.MachineResult_setEnergyDeSer";




import { MachineResult_setEnergy } from 'ftdt/commands/MachineResult_setEnergy';

