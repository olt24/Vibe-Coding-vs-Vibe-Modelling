/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_addSlotsDeSer extends CommandDeSer<Simulation_addSlots> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_addSlots | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_addSlots(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["slotsGemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: Simulation_addSlots, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("slotsGemId", command.getSlotsGemId());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
Simulation_addSlotsDeSer["__class"] = "dtps.commands.Simulation_addSlotsDeSer";




import { Simulation_addSlots } from 'dtps/commands/Simulation_addSlots';


import { Simulation } from 'dtps/Simulation';

