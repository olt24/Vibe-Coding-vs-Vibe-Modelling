/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class StartSimulationDeSer extends CommandDeSer<StartSimulation> {
    async fromJsonObject(jsonObject: any): Promise<(StartSimulation | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new StartSimulation(/* getValue *//* getAsJsonString *//* getMember */jsonObject["simulationName"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["simulationSpeed"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["allMachines"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["machineKeys"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["errorChancePercent"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["nonRecoverableErrorChancePercent"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["maxRetriesPerPackage"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["errorRecoveryTimeSec"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["redPackagesCount"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["bluePackagesCount"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["packageOrder"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["randomSeed"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["verboseLog"]));
    }

    public buildJson(command: StartSimulation, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("simulationName", command.getSimulationName());
        jsonPrinter.member("simulationSpeed", command.getSimulationSpeed());
        jsonPrinter.member("allMachines", command.isAllMachines());
        jsonPrinter.member("machineKeys", command.getMachineKeys());
        jsonPrinter.member("errorChancePercent", command.getErrorChancePercent());
        jsonPrinter.member("nonRecoverableErrorChancePercent", command.getNonRecoverableErrorChancePercent());
        jsonPrinter.member("maxRetriesPerPackage", command.getMaxRetriesPerPackage());
        jsonPrinter.member("errorRecoveryTimeSec", command.getErrorRecoveryTimeSec());
        jsonPrinter.member("redPackagesCount", command.getRedPackagesCount());
        jsonPrinter.member("bluePackagesCount", command.getBluePackagesCount());
        jsonPrinter.member("packageOrder", command.getPackageOrder());
        jsonPrinter.member("randomSeed", command.getRandomSeed());
        jsonPrinter.member("verboseLog", command.isVerboseLog());
    }
}
StartSimulationDeSer["__class"] = "dtps.commands.StartSimulationDeSer";




import { StartSimulation } from 'dtps/commands/StartSimulation';

