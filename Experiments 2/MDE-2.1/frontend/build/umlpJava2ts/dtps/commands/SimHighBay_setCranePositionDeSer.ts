/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_setCranePositionDeSer extends CommandDeSer<SimHighBay_setCranePosition> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_setCranePosition | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_setCranePosition(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>SimCranePosition[/* getValue *//* getAsJsonString *//* getMember */jsonObject["cranePosition"]]));
    }

    public buildJson(command: SimHighBay_setCranePosition, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("cranePosition", /* Enum.name */SimCranePosition[command.getCranePosition()]);
    }
}
SimHighBay_setCranePositionDeSer["__class"] = "dtps.commands.SimHighBay_setCranePositionDeSer";




import { SimHighBay_setCranePosition } from 'dtps/commands/SimHighBay_setCranePosition';


import { SimCranePosition } from 'dtps/SimCranePosition';

