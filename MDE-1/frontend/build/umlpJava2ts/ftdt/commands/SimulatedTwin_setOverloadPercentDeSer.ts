/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedTwin_setOverloadPercentDeSer extends CommandDeSer<SimulatedTwin_setOverloadPercent> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedTwin_setOverloadPercent | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedTwin_setOverloadPercent(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["overloadPercent"]));
    }

    public buildJson(command: SimulatedTwin_setOverloadPercent, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("overloadPercent", command.getOverloadPercent());
    }
}
SimulatedTwin_setOverloadPercentDeSer["__class"] = "ftdt.commands.SimulatedTwin_setOverloadPercentDeSer";




import { SimulatedTwin_setOverloadPercent } from 'ftdt/commands/SimulatedTwin_setOverloadPercent';

