/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_setFixMConveyorBelt01DeSer extends CommandDeSer<OptimizationRequest_setFixMConveyorBelt01> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_setFixMConveyorBelt01 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_setFixMConveyorBelt01(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMConveyorBelt01"]));
    }

    public buildJson(command: OptimizationRequest_setFixMConveyorBelt01, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("fixMConveyorBelt01", command.isFixMConveyorBelt01());
    }
}
OptimizationRequest_setFixMConveyorBelt01DeSer["__class"] = "ftdt.commands.OptimizationRequest_setFixMConveyorBelt01DeSer";




import { OptimizationRequest_setFixMConveyorBelt01 } from 'ftdt/commands/OptimizationRequest_setFixMConveyorBelt01';

