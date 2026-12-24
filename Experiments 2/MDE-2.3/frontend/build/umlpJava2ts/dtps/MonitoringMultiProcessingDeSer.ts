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

export class MonitoringMultiProcessingDeSer implements JsonDeSer<MonitoringMultiProcessing> {
    serializeConveyorRunning(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("conveyorRunning", obj.isConveyorRunning());
    }

    deserializeConveyorRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["conveyorRunning"];
    }

    serializeActOvenInward(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("actOvenInward", obj.isActOvenInward());
    }

    deserializeActOvenInward(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actOvenInward"];
    }

    serializeSensOven(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("sensOven", obj.isSensOven());
    }

    deserializeSensOven(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["sensOven"];
    }

    serializeOvenLight(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("ovenLight", obj.isOvenLight());
    }

    deserializeOvenLight(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["ovenLight"];
    }

    serializeActGripperToOven(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("actGripperToOven", obj.isActGripperToOven());
    }

    deserializeActGripperToOven(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actGripperToOven"];
    }

    serializeSensTurntablePosVacuum(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("sensTurntablePosVacuum", obj.isSensTurntablePosVacuum());
    }

    deserializeSensTurntablePosVacuum(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["sensTurntablePosVacuum"];
    }

    serializeActRotClockwise(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("actRotClockwise", obj.isActRotClockwise());
    }

    deserializeActRotClockwise(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actRotClockwise"];
    }

    serializeSensTurntablePosSaw(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("sensTurntablePosSaw", obj.isSensTurntablePosSaw());
    }

    deserializeSensTurntablePosSaw(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["sensTurntablePosSaw"];
    }

    serializeActSaw(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("actSaw", obj.isActSaw());
    }

    deserializeActSaw(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actSaw"];
    }

    serializeConveyorForward(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("conveyorForward", obj.isConveyorForward());
    }

    deserializeConveyorForward(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["conveyorForward"];
    }

    serializeCompressor(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("compressor", obj.isCompressor());
    }

    deserializeCompressor(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["compressor"];
    }

    serializeName(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("name", obj.getName());
    }

    deserializeName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["name"];
    }

    serializeDisplayName(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("displayName", obj.getDisplayName());
    }

    deserializeDisplayName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["displayName"];
    }

    serializeMqttTopic(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("mqttTopic", obj.getMqttTopic());
    }

    deserializeMqttTopic(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["mqttTopic"];
    }

    serializeState(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    serializeTemperature(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("temperature", obj.getTemperature());
    }

    deserializeTemperature(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["temperature"];
    }

    serializeRpm(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("rpm", obj.getRpm());
    }

    deserializeRpm(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["rpm"];
    }

    serializeCo2PerEvent(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("co2PerEvent", obj.getCo2PerEvent());
    }

    deserializeCo2PerEvent(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["co2PerEvent"];
    }

    serializeElectricityKwhPerEvent(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("electricityKwhPerEvent", obj.getElectricityKwhPerEvent());
    }

    deserializeElectricityKwhPerEvent(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["electricityKwhPerEvent"];
    }

    serializeLastMaintenance(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("lastMaintenance", obj.getLastMaintenance());
    }

    deserializeLastMaintenance(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["lastMaintenance"];
    }

    serializeMaintenanceDue(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("maintenanceDue", obj.getMaintenanceDue());
    }

    deserializeMaintenanceDue(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["maintenanceDue"];
    }

    serializeRegistrationIndex(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("registrationIndex", obj.getRegistrationIndex());
    }

    deserializeRegistrationIndex(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["registrationIndex"];
    }

    serializeLineIndex(obj: MonitoringMultiProcessing, printer: JsonPrinter) {
        printer.member("lineIndex", obj.getLineIndex());
    }

    deserializeLineIndex(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["lineIndex"];
    }

    public async serialize(obj: MonitoringMultiProcessing): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(MonitoringMultiProcessing | null)> {
        const builder: MonitoringMultiProcessingBuilder = DtpsManager.monitoringMultiProcessingBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.conveyorRunning(this.deserializeConveyorRunning(json)).actOvenInward(this.deserializeActOvenInward(json)).sensOven(this.deserializeSensOven(json)).ovenLight(this.deserializeOvenLight(json)).actGripperToOven(this.deserializeActGripperToOven(json)).sensTurntablePosVacuum(this.deserializeSensTurntablePosVacuum(json)).actRotClockwise(this.deserializeActRotClockwise(json)).sensTurntablePosSaw(this.deserializeSensTurntablePosSaw(json)).actSaw(this.deserializeActSaw(json)).conveyorForward(this.deserializeConveyorForward(json)).compressor(this.deserializeCompressor(json)).name(this.deserializeName(json)).displayName(this.deserializeDisplayName(json)).mqttTopic(this.deserializeMqttTopic(json)).state(this.deserializeState(json)).temperature(this.deserializeTemperature(json)).rpm(this.deserializeRpm(json)).co2PerEvent(this.deserializeCo2PerEvent(json)).electricityKwhPerEvent(this.deserializeElectricityKwhPerEvent(json)).lastMaintenance(this.deserializeLastMaintenance(json)).maintenanceDue(this.deserializeMaintenanceDue(json)).registrationIndex(this.deserializeRegistrationIndex(json)).lineIndex(this.deserializeLineIndex(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: MonitoringMultiProcessing, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeConveyorRunning(obj, jsonPrinter);
        this.serializeActOvenInward(obj, jsonPrinter);
        this.serializeSensOven(obj, jsonPrinter);
        this.serializeOvenLight(obj, jsonPrinter);
        this.serializeActGripperToOven(obj, jsonPrinter);
        this.serializeSensTurntablePosVacuum(obj, jsonPrinter);
        this.serializeActRotClockwise(obj, jsonPrinter);
        this.serializeSensTurntablePosSaw(obj, jsonPrinter);
        this.serializeActSaw(obj, jsonPrinter);
        this.serializeConveyorForward(obj, jsonPrinter);
        this.serializeCompressor(obj, jsonPrinter);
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

    public async fromJson(jsonElement: any): Promise<(MonitoringMultiProcessing | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: MonitoringMultiProcessing, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: MonitoringMultiProcessingBuilder, json: any) {
    }

    constructor() {
    }
}
MonitoringMultiProcessingDeSer["__class"] = "dtps.MonitoringMultiProcessingDeSer";
MonitoringMultiProcessingDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { DtpsManager } from 'dtps/DtpsManager';


import { MonitoringMultiProcessingBuilder } from 'dtps/MonitoringMultiProcessingBuilder';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

