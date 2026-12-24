/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimVacuumGripper_setNameDeSer extends CommandDeSer<SimVacuumGripper_setName> {
    async fromJsonObject(jsonObject: any): Promise<(SimVacuumGripper_setName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimVacuumGripper_setName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["name"]));
    }

    public buildJson(command: SimVacuumGripper_setName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("name", command.getName());
    }
}
SimVacuumGripper_setNameDeSer["__class"] = "dtps.commands.SimVacuumGripper_setNameDeSer";




import { SimVacuumGripper_setName } from 'dtps/commands/SimVacuumGripper_setName';

