/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class RequestSuggestionsDeSer extends CommandDeSer<RequestSuggestions> {
    async fromJsonObject(jsonObject: any): Promise<(RequestSuggestions | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new RequestSuggestions(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["runId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixG"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMSortingLine01"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMVacuumGripper02"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMConveyorBelt01"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMVacuumGripper01"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMMultiProcessing01"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMHighBay01"]));
    }

    public buildJson(command: RequestSuggestions, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("runId", command.getRunId());
        jsonPrinter.member("fixG", command.isFixG());
        jsonPrinter.member("fixMSortingLine01", command.isFixMSortingLine01());
        jsonPrinter.member("fixMVacuumGripper02", command.isFixMVacuumGripper02());
        jsonPrinter.member("fixMConveyorBelt01", command.isFixMConveyorBelt01());
        jsonPrinter.member("fixMVacuumGripper01", command.isFixMVacuumGripper01());
        jsonPrinter.member("fixMMultiProcessing01", command.isFixMMultiProcessing01());
        jsonPrinter.member("fixMHighBay01", command.isFixMHighBay01());
    }
}
RequestSuggestionsDeSer["__class"] = "ftdt.commands.RequestSuggestionsDeSer";




import { RequestSuggestions } from 'ftdt/commands/RequestSuggestions';

