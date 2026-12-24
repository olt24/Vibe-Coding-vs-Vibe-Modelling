/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { JsonDeSer } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimulationParametersDeSer implements JsonDeSer<SimulationParameters> {
    serializeSimulationDays(obj: SimulationParameters, printer: JsonPrinter) {
        printer.member("simulationDays", obj.getSimulationDays());
    }

    deserializeSimulationDays(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["simulationDays"];
    }

    serializeSimulationHours(obj: SimulationParameters, printer: JsonPrinter) {
        printer.member("simulationHours", obj.getSimulationHours());
    }

    deserializeSimulationHours(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["simulationHours"];
    }

    serializeSimulationMinutes(obj: SimulationParameters, printer: JsonPrinter) {
        printer.member("simulationMinutes", obj.getSimulationMinutes());
    }

    deserializeSimulationMinutes(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["simulationMinutes"];
    }

    serializeSpeedMultiplier(obj: SimulationParameters, printer: JsonPrinter) {
        printer.member("speedMultiplier", obj.getSpeedMultiplier());
    }

    deserializeSpeedMultiplier(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["speedMultiplier"];
    }

    serializePackageGenerationInterval(obj: SimulationParameters, printer: JsonPrinter) {
        printer.member("packageGenerationInterval", obj.getPackageGenerationInterval());
    }

    deserializePackageGenerationInterval(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["packageGenerationInterval"];
    }

    async serializeMachinePowerMultipliers(obj: SimulationParameters, printer: JsonPrinter) {
        printer.beginArray("machinePowerMultipliers");
        for await(let e of (await obj.getMachinePowerMultipliersList())) {
                        {
                printer.value(e);
            }
        }
        printer.endArray();
    }

    async deserializeMachinePowerMultipliers(json: any): Promise<IUMLPList<number>> {
        const result: IUMLPList<number> = <any>(new UMLPArrayList());
        if (!/* hasMember */(json["machinePowerMultipliers"] != undefined && json["machinePowerMultipliers"] != null)){
            return result;
        }
        for await(let e of (await /* getArrayMember */json["machinePowerMultipliers"])) {
                        {
                await result.add(/* getNumberAsDouble *//* getAsJsonNumber */e);
            }
        }
        return result;
    }

    public async serialize(obj: SimulationParameters): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SimulationParameters | null)> {
        const builder: SimulationParametersBuilder = FtdtManager.simulationParametersBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.simulationDays(this.deserializeSimulationDays(json)).simulationHours(this.deserializeSimulationHours(json)).simulationMinutes(this.deserializeSimulationMinutes(json)).speedMultiplier(this.deserializeSpeedMultiplier(json)).packageGenerationInterval(this.deserializePackageGenerationInterval(json)).machinePowerMultipliers((await this.deserializeMachinePowerMultipliers(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: SimulationParameters, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeSimulationDays(obj, jsonPrinter);
        this.serializeSimulationHours(obj, jsonPrinter);
        this.serializeSimulationMinutes(obj, jsonPrinter);
        this.serializeSpeedMultiplier(obj, jsonPrinter);
        this.serializePackageGenerationInterval(obj, jsonPrinter);
        await this.serializeMachinePowerMultipliers(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SimulationParameters | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SimulationParameters, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimulationParametersBuilder, json: any) {
    }

    constructor() {
    }
}
SimulationParametersDeSer["__class"] = "ftdt.SimulationParametersDeSer";
SimulationParametersDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SimulationParametersBuilder } from 'ftdt/SimulationParametersBuilder';


import { SimulationParameters } from 'ftdt/SimulationParameters';

