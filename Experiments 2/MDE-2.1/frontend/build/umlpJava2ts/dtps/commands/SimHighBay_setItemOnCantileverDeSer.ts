/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_setItemOnCantileverDeSer extends CommandDeSer<SimHighBay_setItemOnCantilever> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_setItemOnCantilever | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_setItemOnCantilever(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["itemOnCantilever"]));
    }

    public buildJson(command: SimHighBay_setItemOnCantilever, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("itemOnCantilever", command.isItemOnCantilever());
    }
}
SimHighBay_setItemOnCantileverDeSer["__class"] = "dtps.commands.SimHighBay_setItemOnCantileverDeSer";




import { SimHighBay_setItemOnCantilever } from 'dtps/commands/SimHighBay_setItemOnCantilever';

