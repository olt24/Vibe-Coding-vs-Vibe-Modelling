/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_setFixGDeSer extends CommandDeSer<OptimizationRequest_setFixG> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_setFixG | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_setFixG(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixG"]));
    }

    public buildJson(command: OptimizationRequest_setFixG, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("fixG", command.isFixG());
    }
}
OptimizationRequest_setFixGDeSer["__class"] = "ftdt.commands.OptimizationRequest_setFixGDeSer";




import { OptimizationRequest_setFixG } from 'ftdt/commands/OptimizationRequest_setFixG';

