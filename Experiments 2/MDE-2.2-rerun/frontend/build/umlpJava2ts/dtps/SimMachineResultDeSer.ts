/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { JsonDeSer } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimMachineResultDeSer implements JsonDeSer<SimMachineResult> {
    serializeSimMachineResultId(obj: SimMachineResult, printer: JsonPrinter) {
        printer.member("simMachineResultId", obj.getSimMachineResultId());
    }

    deserializeSimMachineResultId(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["simMachineResultId"];
    }

    serializeMachineName(obj: SimMachineResult, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    serializeProcessedPackagesCount(obj: SimMachineResult, printer: JsonPrinter) {
        printer.member("processedPackagesCount", obj.getProcessedPackagesCount());
    }

    deserializeProcessedPackagesCount(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["processedPackagesCount"];
    }

    serializeErrorCount(obj: SimMachineResult, printer: JsonPrinter) {
        printer.member("errorCount", obj.getErrorCount());
    }

    deserializeErrorCount(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["errorCount"];
    }

    serializeDowntimeMs(obj: SimMachineResult, printer: JsonPrinter) {
        printer.member("downtimeMs", obj.getDowntimeMs());
    }

    deserializeDowntimeMs(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["downtimeMs"];
    }

    serializeSimulatedDurationMs(obj: SimMachineResult, printer: JsonPrinter) {
        printer.member("simulatedDurationMs", obj.getSimulatedDurationMs());
    }

    deserializeSimulatedDurationMs(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["simulatedDurationMs"];
    }

    serializeRealDurationMs(obj: SimMachineResult, printer: JsonPrinter) {
        printer.member("realDurationMs", obj.getRealDurationMs());
    }

    deserializeRealDurationMs(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["realDurationMs"];
    }

    serializeDuration(obj: SimMachineResult, printer: JsonPrinter) {
        printer.member("duration", obj.getDuration());
    }

    deserializeDuration(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["duration"];
    }

    serializeConsumption(obj: SimMachineResult, printer: JsonPrinter) {
        printer.member("consumption", obj.getConsumption());
    }

    deserializeConsumption(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["consumption"];
    }

    serializeThroughput(obj: SimMachineResult, printer: JsonPrinter) {
        printer.member("throughput", obj.getThroughput());
    }

    deserializeThroughput(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["throughput"];
    }

    public async serialize(obj: SimMachineResult): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SimMachineResult | null)> {
        const builder: SimMachineResultBuilder = DtpsManager.simMachineResultBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.simMachineResultId(this.deserializeSimMachineResultId(json)).machineName(this.deserializeMachineName(json)).processedPackagesCount(this.deserializeProcessedPackagesCount(json)).errorCount(this.deserializeErrorCount(json)).downtimeMs(this.deserializeDowntimeMs(json)).simulatedDurationMs(this.deserializeSimulatedDurationMs(json)).realDurationMs(this.deserializeRealDurationMs(json)).duration(this.deserializeDuration(json)).consumption(this.deserializeConsumption(json)).throughput(this.deserializeThroughput(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: SimMachineResult, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeSimMachineResultId(obj, jsonPrinter);
        this.serializeMachineName(obj, jsonPrinter);
        this.serializeProcessedPackagesCount(obj, jsonPrinter);
        this.serializeErrorCount(obj, jsonPrinter);
        this.serializeDowntimeMs(obj, jsonPrinter);
        this.serializeSimulatedDurationMs(obj, jsonPrinter);
        this.serializeRealDurationMs(obj, jsonPrinter);
        this.serializeDuration(obj, jsonPrinter);
        this.serializeConsumption(obj, jsonPrinter);
        this.serializeThroughput(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SimMachineResult | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SimMachineResult, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimMachineResultBuilder, json: any) {
    }

    constructor() {
    }
}
SimMachineResultDeSer["__class"] = "dtps.SimMachineResultDeSer";
SimMachineResultDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { DtpsManager } from 'dtps/DtpsManager';


import { SimMachineResultBuilder } from 'dtps/SimMachineResultBuilder';


import { SimMachineResult } from 'dtps/SimMachineResult';

