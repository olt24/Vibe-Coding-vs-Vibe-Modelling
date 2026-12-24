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

export class MonitoringConveyorBeltDeSer implements JsonDeSer<MonitoringConveyorBelt> {
    serializeForward(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("forward", obj.isForward());
    }

    deserializeForward(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["forward"];
    }

    serializeConveyorRunning(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("conveyorRunning", obj.isConveyorRunning());
    }

    deserializeConveyorRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["conveyorRunning"];
    }

    serializeName(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("name", obj.getName());
    }

    deserializeName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["name"];
    }

    serializeDisplayName(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("displayName", obj.getDisplayName());
    }

    deserializeDisplayName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["displayName"];
    }

    serializeMqttTopic(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("mqttTopic", obj.getMqttTopic());
    }

    deserializeMqttTopic(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["mqttTopic"];
    }

    serializeState(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    serializeTemperature(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("temperature", obj.getTemperature());
    }

    deserializeTemperature(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["temperature"];
    }

    serializeRpm(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("rpm", obj.getRpm());
    }

    deserializeRpm(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["rpm"];
    }

    serializeCo2PerEvent(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("co2PerEvent", obj.getCo2PerEvent());
    }

    deserializeCo2PerEvent(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["co2PerEvent"];
    }

    serializeElectricityKwhPerEvent(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("electricityKwhPerEvent", obj.getElectricityKwhPerEvent());
    }

    deserializeElectricityKwhPerEvent(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["electricityKwhPerEvent"];
    }

    serializeLastMaintenance(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("lastMaintenance", obj.getLastMaintenance());
    }

    deserializeLastMaintenance(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["lastMaintenance"];
    }

    serializeMaintenanceDue(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("maintenanceDue", obj.getMaintenanceDue());
    }

    deserializeMaintenanceDue(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["maintenanceDue"];
    }

    serializeRegistrationIndex(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("registrationIndex", obj.getRegistrationIndex());
    }

    deserializeRegistrationIndex(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["registrationIndex"];
    }

    serializeLineIndex(obj: MonitoringConveyorBelt, printer: JsonPrinter) {
        printer.member("lineIndex", obj.getLineIndex());
    }

    deserializeLineIndex(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["lineIndex"];
    }

    public async serialize(obj: MonitoringConveyorBelt): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(MonitoringConveyorBelt | null)> {
        const builder: MonitoringConveyorBeltBuilder = DtpsManager.monitoringConveyorBeltBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.forward(this.deserializeForward(json)).conveyorRunning(this.deserializeConveyorRunning(json)).name(this.deserializeName(json)).displayName(this.deserializeDisplayName(json)).mqttTopic(this.deserializeMqttTopic(json)).state(this.deserializeState(json)).temperature(this.deserializeTemperature(json)).rpm(this.deserializeRpm(json)).co2PerEvent(this.deserializeCo2PerEvent(json)).electricityKwhPerEvent(this.deserializeElectricityKwhPerEvent(json)).lastMaintenance(this.deserializeLastMaintenance(json)).maintenanceDue(this.deserializeMaintenanceDue(json)).registrationIndex(this.deserializeRegistrationIndex(json)).lineIndex(this.deserializeLineIndex(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: MonitoringConveyorBelt, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeForward(obj, jsonPrinter);
        this.serializeConveyorRunning(obj, jsonPrinter);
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

    public async fromJson(jsonElement: any): Promise<(MonitoringConveyorBelt | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: MonitoringConveyorBelt, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: MonitoringConveyorBeltBuilder, json: any) {
    }

    constructor() {
    }
}
MonitoringConveyorBeltDeSer["__class"] = "dtps.MonitoringConveyorBeltDeSer";
MonitoringConveyorBeltDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { DtpsManager } from 'dtps/DtpsManager';


import { MonitoringConveyorBeltBuilder } from 'dtps/MonitoringConveyorBeltBuilder';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

