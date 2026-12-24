/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class GlobalStats_setTotalCo2EmissionsDeSer extends CommandDeSer<GlobalStats_setTotalCo2Emissions> {
    async fromJsonObject(jsonObject: any): Promise<(GlobalStats_setTotalCo2Emissions | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new GlobalStats_setTotalCo2Emissions(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["totalCo2Emissions"]));
    }

    public buildJson(command: GlobalStats_setTotalCo2Emissions, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("totalCo2Emissions", command.getTotalCo2Emissions());
    }
}
GlobalStats_setTotalCo2EmissionsDeSer["__class"] = "dtps.commands.GlobalStats_setTotalCo2EmissionsDeSer";




import { GlobalStats_setTotalCo2Emissions } from 'dtps/commands/GlobalStats_setTotalCo2Emissions';

