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

export class MonitoringHighBayDeSer implements JsonDeSer<MonitoringHighBay> {
    serializeActDown(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("actDown", obj.isActDown());
    }

    deserializeActDown(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actDown"];
    }

    serializeActUp(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("actUp", obj.isActUp());
    }

    deserializeActUp(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actUp"];
    }

    serializeActCantileverForward(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("actCantileverForward", obj.isActCantileverForward());
    }

    deserializeActCantileverForward(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actCantileverForward"];
    }

    serializeActCantileverBackward(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("actCantileverBackward", obj.isActCantileverBackward());
    }

    deserializeActCantileverBackward(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actCantileverBackward"];
    }

    serializeName(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("name", obj.getName());
    }

    deserializeName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["name"];
    }

    serializeDisplayName(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("displayName", obj.getDisplayName());
    }

    deserializeDisplayName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["displayName"];
    }

    serializeMqttTopic(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("mqttTopic", obj.getMqttTopic());
    }

    deserializeMqttTopic(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["mqttTopic"];
    }

    serializeState(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    serializeTemperature(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("temperature", obj.getTemperature());
    }

    deserializeTemperature(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["temperature"];
    }

    serializeRpm(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("rpm", obj.getRpm());
    }

    deserializeRpm(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["rpm"];
    }

    serializeCo2PerEvent(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("co2PerEvent", obj.getCo2PerEvent());
    }

    deserializeCo2PerEvent(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["co2PerEvent"];
    }

    serializeElectricityKwhPerEvent(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("electricityKwhPerEvent", obj.getElectricityKwhPerEvent());
    }

    deserializeElectricityKwhPerEvent(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["electricityKwhPerEvent"];
    }

    serializeLastMaintenance(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("lastMaintenance", obj.getLastMaintenance());
    }

    deserializeLastMaintenance(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["lastMaintenance"];
    }

    serializeMaintenanceDue(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("maintenanceDue", obj.getMaintenanceDue());
    }

    deserializeMaintenanceDue(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["maintenanceDue"];
    }

    serializeRegistrationIndex(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("registrationIndex", obj.getRegistrationIndex());
    }

    deserializeRegistrationIndex(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["registrationIndex"];
    }

    serializeLineIndex(obj: MonitoringHighBay, printer: JsonPrinter) {
        printer.member("lineIndex", obj.getLineIndex());
    }

    deserializeLineIndex(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["lineIndex"];
    }

    public async serialize(obj: MonitoringHighBay): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(MonitoringHighBay | null)> {
        const builder: MonitoringHighBayBuilder = DtpsManager.monitoringHighBayBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.actDown(this.deserializeActDown(json)).actUp(this.deserializeActUp(json)).actCantileverForward(this.deserializeActCantileverForward(json)).actCantileverBackward(this.deserializeActCantileverBackward(json)).name(this.deserializeName(json)).displayName(this.deserializeDisplayName(json)).mqttTopic(this.deserializeMqttTopic(json)).state(this.deserializeState(json)).temperature(this.deserializeTemperature(json)).rpm(this.deserializeRpm(json)).co2PerEvent(this.deserializeCo2PerEvent(json)).electricityKwhPerEvent(this.deserializeElectricityKwhPerEvent(json)).lastMaintenance(this.deserializeLastMaintenance(json)).maintenanceDue(this.deserializeMaintenanceDue(json)).registrationIndex(this.deserializeRegistrationIndex(json)).lineIndex(this.deserializeLineIndex(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: MonitoringHighBay, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeActDown(obj, jsonPrinter);
        this.serializeActUp(obj, jsonPrinter);
        this.serializeActCantileverForward(obj, jsonPrinter);
        this.serializeActCantileverBackward(obj, jsonPrinter);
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

    public async fromJson(jsonElement: any): Promise<(MonitoringHighBay | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: MonitoringHighBay, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: MonitoringHighBayBuilder, json: any) {
    }

    constructor() {
    }
}
MonitoringHighBayDeSer["__class"] = "dtps.MonitoringHighBayDeSer";
MonitoringHighBayDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { DtpsManager } from 'dtps/DtpsManager';


import { MonitoringHighBayBuilder } from 'dtps/MonitoringHighBayBuilder';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

