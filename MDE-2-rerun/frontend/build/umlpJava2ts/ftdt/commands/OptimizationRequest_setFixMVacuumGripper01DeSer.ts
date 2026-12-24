/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_setFixMVacuumGripper01DeSer extends CommandDeSer<OptimizationRequest_setFixMVacuumGripper01> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_setFixMVacuumGripper01 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_setFixMVacuumGripper01(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMVacuumGripper01"]));
    }

    public buildJson(command: OptimizationRequest_setFixMVacuumGripper01, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("fixMVacuumGripper01", command.isFixMVacuumGripper01());
    }
}
OptimizationRequest_setFixMVacuumGripper01DeSer["__class"] = "ftdt.commands.OptimizationRequest_setFixMVacuumGripper01DeSer";




import { OptimizationRequest_setFixMVacuumGripper01 } from 'ftdt/commands/OptimizationRequest_setFixMVacuumGripper01';

