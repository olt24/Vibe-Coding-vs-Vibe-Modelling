/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedTwin_setHeatLevelDeSer extends CommandDeSer<SimulatedTwin_setHeatLevel> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedTwin_setHeatLevel | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedTwin_setHeatLevel(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["heatLevel"]));
    }

    public buildJson(command: SimulatedTwin_setHeatLevel, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("heatLevel", command.getHeatLevel());
    }
}
SimulatedTwin_setHeatLevelDeSer["__class"] = "ftdt.commands.SimulatedTwin_setHeatLevelDeSer";




import { SimulatedTwin_setHeatLevel } from 'ftdt/commands/SimulatedTwin_setHeatLevel';

