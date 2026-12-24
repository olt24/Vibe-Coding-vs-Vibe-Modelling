/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_setRunIdDeSer extends CommandDeSer<OptimizationRequest_setRunId> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_setRunId | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_setRunId(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["runId"]));
    }

    public buildJson(command: OptimizationRequest_setRunId, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("runId", command.getRunId());
    }
}
OptimizationRequest_setRunIdDeSer["__class"] = "ftdt.commands.OptimizationRequest_setRunIdDeSer";




import { OptimizationRequest_setRunId } from 'ftdt/commands/OptimizationRequest_setRunId';

