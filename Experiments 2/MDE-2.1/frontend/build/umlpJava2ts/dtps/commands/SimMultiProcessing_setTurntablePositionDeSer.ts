/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMultiProcessing_setTurntablePositionDeSer extends CommandDeSer<SimMultiProcessing_setTurntablePosition> {
    async fromJsonObject(jsonObject: any): Promise<(SimMultiProcessing_setTurntablePosition | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMultiProcessing_setTurntablePosition(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>SimTurntablePosition[/* getValue *//* getAsJsonString *//* getMember */jsonObject["turntablePosition"]]));
    }

    public buildJson(command: SimMultiProcessing_setTurntablePosition, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("turntablePosition", /* Enum.name */SimTurntablePosition[command.getTurntablePosition()]);
    }
}
SimMultiProcessing_setTurntablePositionDeSer["__class"] = "dtps.commands.SimMultiProcessing_setTurntablePositionDeSer";




import { SimMultiProcessing_setTurntablePosition } from 'dtps/commands/SimMultiProcessing_setTurntablePosition';


import { SimTurntablePosition } from 'dtps/SimTurntablePosition';

