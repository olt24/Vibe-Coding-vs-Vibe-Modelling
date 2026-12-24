/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_setStoredItemsDeSer extends CommandDeSer<SimHighBay_setStoredItems> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_setStoredItems | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_setStoredItems(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["storedItems"]));
    }

    public buildJson(command: SimHighBay_setStoredItems, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("storedItems", command.getStoredItems());
    }
}
SimHighBay_setStoredItemsDeSer["__class"] = "dtps.commands.SimHighBay_setStoredItemsDeSer";




import { SimHighBay_setStoredItems } from 'dtps/commands/SimHighBay_setStoredItems';

