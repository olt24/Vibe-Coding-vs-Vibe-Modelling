/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class StartRunDeSer extends CommandDeSer<StartRun> {
    async fromJsonObject(jsonObject: any): Promise<(StartRun | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new StartRun(/* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["simulationDays"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["simulationHours"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["simulationMinutes"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["speedMultiplier"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["packageGenerationInterval"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["mSortingLine01"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["mVacuumGripper02"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["mConveyorBelt01"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["mVacuumGripper01"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["mMultiProcessing01"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["mHighBay01"]));
    }

    public buildJson(command: StartRun, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("simulationDays", command.getSimulationDays());
        jsonPrinter.member("simulationHours", command.getSimulationHours());
        jsonPrinter.member("simulationMinutes", command.getSimulationMinutes());
        jsonPrinter.member("speedMultiplier", command.getSpeedMultiplier());
        jsonPrinter.member("packageGenerationInterval", command.getPackageGenerationInterval());
        jsonPrinter.member("mSortingLine01", command.getMSortingLine01());
        jsonPrinter.member("mVacuumGripper02", command.getMVacuumGripper02());
        jsonPrinter.member("mConveyorBelt01", command.getMConveyorBelt01());
        jsonPrinter.member("mVacuumGripper01", command.getMVacuumGripper01());
        jsonPrinter.member("mMultiProcessing01", command.getMMultiProcessing01());
        jsonPrinter.member("mHighBay01", command.getMHighBay01());
    }
}
StartRunDeSer["__class"] = "ftdt.commands.StartRunDeSer";




import { StartRun } from 'ftdt/commands/StartRun';

