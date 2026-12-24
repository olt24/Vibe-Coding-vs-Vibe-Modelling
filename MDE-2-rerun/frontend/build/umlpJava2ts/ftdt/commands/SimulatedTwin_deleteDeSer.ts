/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedTwin_deleteDeSer extends CommandDeSer<SimulatedTwin_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedTwin_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedTwin_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimulatedTwin_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimulatedTwin_deleteDeSer["__class"] = "ftdt.commands.SimulatedTwin_deleteDeSer";




import { SimulatedTwin_delete } from 'ftdt/commands/SimulatedTwin_delete';


import { SimulatedTwinDeSer } from 'ftdt/SimulatedTwinDeSer';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';

