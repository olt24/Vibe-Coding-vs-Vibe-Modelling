/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedTwin_setStateNameDeSer extends CommandDeSer<SimulatedTwin_setStateName> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedTwin_setStateName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedTwin_setStateName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["stateName"]));
    }

    public buildJson(command: SimulatedTwin_setStateName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("stateName", command.getStateName());
    }
}
SimulatedTwin_setStateNameDeSer["__class"] = "ftdt.commands.SimulatedTwin_setStateNameDeSer";




import { SimulatedTwin_setStateName } from 'ftdt/commands/SimulatedTwin_setStateName';

