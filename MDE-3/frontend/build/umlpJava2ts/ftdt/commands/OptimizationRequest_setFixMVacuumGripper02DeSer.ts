/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_setFixMVacuumGripper02DeSer extends CommandDeSer<OptimizationRequest_setFixMVacuumGripper02> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_setFixMVacuumGripper02 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_setFixMVacuumGripper02(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMVacuumGripper02"]));
    }

    public buildJson(command: OptimizationRequest_setFixMVacuumGripper02, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("fixMVacuumGripper02", command.isFixMVacuumGripper02());
    }
}
OptimizationRequest_setFixMVacuumGripper02DeSer["__class"] = "ftdt.commands.OptimizationRequest_setFixMVacuumGripper02DeSer";




import { OptimizationRequest_setFixMVacuumGripper02 } from 'ftdt/commands/OptimizationRequest_setFixMVacuumGripper02';

