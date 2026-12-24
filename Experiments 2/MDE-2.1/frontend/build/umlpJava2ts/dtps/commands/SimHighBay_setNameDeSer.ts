/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_setNameDeSer extends CommandDeSer<SimHighBay_setName> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_setName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_setName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["name"]));
    }

    public buildJson(command: SimHighBay_setName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("name", command.getName());
    }
}
SimHighBay_setNameDeSer["__class"] = "dtps.commands.SimHighBay_setNameDeSer";




import { SimHighBay_setName } from 'dtps/commands/SimHighBay_setName';

