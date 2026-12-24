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

export class MonitoringSortingLineDeSer implements JsonDeSer<MonitoringSortingLine> {
    serializeConveyorRunning(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("conveyorRunning", obj.isConveyorRunning());
    }

    deserializeConveyorRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["conveyorRunning"];
    }

    serializeCompressorRunning(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("compressorRunning", obj.isCompressorRunning());
    }

    deserializeCompressorRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["compressorRunning"];
    }

    serializeActRedEjector(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("actRedEjector", obj.isActRedEjector());
    }

    deserializeActRedEjector(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actRedEjector"];
    }

    serializeName(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("name", obj.getName());
    }

    deserializeName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["name"];
    }

    serializeDisplayName(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("displayName", obj.getDisplayName());
    }

    deserializeDisplayName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["displayName"];
    }

    serializeMqttTopic(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("mqttTopic", obj.getMqttTopic());
    }

    deserializeMqttTopic(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["mqttTopic"];
    }

    serializeState(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    serializeTemperature(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("temperature", obj.getTemperature());
    }

    deserializeTemperature(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["temperature"];
    }

    serializeRpm(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("rpm", obj.getRpm());
    }

    deserializeRpm(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["rpm"];
    }

    serializeCo2PerEvent(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("co2PerEvent", obj.getCo2PerEvent());
    }

    deserializeCo2PerEvent(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["co2PerEvent"];
    }

    serializeElectricityKwhPerEvent(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("electricityKwhPerEvent", obj.getElectricityKwhPerEvent());
    }

    deserializeElectricityKwhPerEvent(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["electricityKwhPerEvent"];
    }

    serializeLastMaintenance(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("lastMaintenance", obj.getLastMaintenance());
    }

    deserializeLastMaintenance(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["lastMaintenance"];
    }

    serializeMaintenanceDue(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("maintenanceDue", obj.getMaintenanceDue());
    }

    deserializeMaintenanceDue(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["maintenanceDue"];
    }

    serializeRegistrationIndex(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("registrationIndex", obj.getRegistrationIndex());
    }

    deserializeRegistrationIndex(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["registrationIndex"];
    }

    serializeLineIndex(obj: MonitoringSortingLine, printer: JsonPrinter) {
        printer.member("lineIndex", obj.getLineIndex());
    }

    deserializeLineIndex(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["lineIndex"];
    }

    public async serialize(obj: MonitoringSortingLine): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(MonitoringSortingLine | null)> {
        const builder: MonitoringSortingLineBuilder = DtpsManager.monitoringSortingLineBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.conveyorRunning(this.deserializeConveyorRunning(json)).compressorRunning(this.deserializeCompressorRunning(json)).actRedEjector(this.deserializeActRedEjector(json)).name(this.deserializeName(json)).displayName(this.deserializeDisplayName(json)).mqttTopic(this.deserializeMqttTopic(json)).state(this.deserializeState(json)).temperature(this.deserializeTemperature(json)).rpm(this.deserializeRpm(json)).co2PerEvent(this.deserializeCo2PerEvent(json)).electricityKwhPerEvent(this.deserializeElectricityKwhPerEvent(json)).lastMaintenance(this.deserializeLastMaintenance(json)).maintenanceDue(this.deserializeMaintenanceDue(json)).registrationIndex(this.deserializeRegistrationIndex(json)).lineIndex(this.deserializeLineIndex(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: MonitoringSortingLine, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeConveyorRunning(obj, jsonPrinter);
        this.serializeCompressorRunning(obj, jsonPrinter);
        this.serializeActRedEjector(obj, jsonPrinter);
        this.serializeName(obj, jsonPrinter);
        this.serializeDisplayName(obj, jsonPrinter);
        this.serializeMqttTopic(obj, jsonPrinter);
        this.serializeState(obj, jsonPrinter);
        this.serializeTemperature(obj, jsonPrinter);
        this.serializeRpm(obj, jsonPrinter);
        this.serializeCo2PerEvent(obj, jsonPrinter);
        this.serializeElectricityKwhPerEvent(obj, jsonPrinter);
        this.serializeLastMaintenance(obj, jsonPrinter);
        this.serializeMaintenanceDue(obj, jsonPrinter);
        this.serializeRegistrationIndex(obj, jsonPrinter);
        this.serializeLineIndex(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(MonitoringSortingLine | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: MonitoringSortingLine, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: MonitoringSortingLineBuilder, json: any) {
    }

    constructor() {
    }
}
MonitoringSortingLineDeSer["__class"] = "dtps.MonitoringSortingLineDeSer";
MonitoringSortingLineDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { DtpsManager } from 'dtps/DtpsManager';


import { MonitoringSortingLineBuilder } from 'dtps/MonitoringSortingLineBuilder';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

