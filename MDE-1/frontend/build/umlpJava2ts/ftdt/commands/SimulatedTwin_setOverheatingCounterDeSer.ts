/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedTwin_setOverheatingCounterDeSer extends CommandDeSer<SimulatedTwin_setOverheatingCounter> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedTwin_setOverheatingCounter | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedTwin_setOverheatingCounter(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["overheatingCounter"]));
    }

    public buildJson(command: SimulatedTwin_setOverheatingCounter, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("overheatingCounter", command.getOverheatingCounter());
    }
}
SimulatedTwin_setOverheatingCounterDeSer["__class"] = "ftdt.commands.SimulatedTwin_setOverheatingCounterDeSer";




import { SimulatedTwin_setOverheatingCounter } from 'ftdt/commands/SimulatedTwin_setOverheatingCounter';

