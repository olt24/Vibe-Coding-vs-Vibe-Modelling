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

export class MonitoringVacuumGripperDeSer implements JsonDeSer<MonitoringVacuumGripper> {
    serializeActVerticalUp(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("actVerticalUp", obj.isActVerticalUp());
    }

    deserializeActVerticalUp(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actVerticalUp"];
    }

    serializeActVerticalDown(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("actVerticalDown", obj.isActVerticalDown());
    }

    deserializeActVerticalDown(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actVerticalDown"];
    }

    serializeActRotRight(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("actRotRight", obj.isActRotRight());
    }

    deserializeActRotRight(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actRotRight"];
    }

    serializeActRotLeft(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("actRotLeft", obj.isActRotLeft());
    }

    deserializeActRotLeft(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actRotLeft"];
    }

    serializeActArmOut(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("actArmOut", obj.isActArmOut());
    }

    deserializeActArmOut(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actArmOut"];
    }

    serializeActArmIn(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("actArmIn", obj.isActArmIn());
    }

    deserializeActArmIn(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["actArmIn"];
    }

    serializeCompressorOn(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("compressorOn", obj.isCompressorOn());
    }

    deserializeCompressorOn(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["compressorOn"];
    }

    serializeValve(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("valve", obj.isValve());
    }

    deserializeValve(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["valve"];
    }

    serializeRotation(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("rotation", obj.getRotation());
    }

    deserializeRotation(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["rotation"];
    }

    serializeHeight(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("height", obj.getHeight());
    }

    deserializeHeight(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["height"];
    }

    serializeForward(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("forward", obj.getForward());
    }

    deserializeForward(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["forward"];
    }

    serializeName(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("name", obj.getName());
    }

    deserializeName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["name"];
    }

    serializeDisplayName(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("displayName", obj.getDisplayName());
    }

    deserializeDisplayName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["displayName"];
    }

    serializeMqttTopic(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("mqttTopic", obj.getMqttTopic());
    }

    deserializeMqttTopic(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["mqttTopic"];
    }

    serializeState(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    serializeTemperature(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("temperature", obj.getTemperature());
    }

    deserializeTemperature(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["temperature"];
    }

    serializeRpm(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("rpm", obj.getRpm());
    }

    deserializeRpm(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["rpm"];
    }

    serializeCo2PerEvent(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("co2PerEvent", obj.getCo2PerEvent());
    }

    deserializeCo2PerEvent(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["co2PerEvent"];
    }

    serializeElectricityKwhPerEvent(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("electricityKwhPerEvent", obj.getElectricityKwhPerEvent());
    }

    deserializeElectricityKwhPerEvent(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["electricityKwhPerEvent"];
    }

    serializeLastMaintenance(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("lastMaintenance", obj.getLastMaintenance());
    }

    deserializeLastMaintenance(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["lastMaintenance"];
    }

    serializeMaintenanceDue(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("maintenanceDue", obj.getMaintenanceDue());
    }

    deserializeMaintenanceDue(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["maintenanceDue"];
    }

    serializeRegistrationIndex(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("registrationIndex", obj.getRegistrationIndex());
    }

    deserializeRegistrationIndex(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["registrationIndex"];
    }

    serializeLineIndex(obj: MonitoringVacuumGripper, printer: JsonPrinter) {
        printer.member("lineIndex", obj.getLineIndex());
    }

    deserializeLineIndex(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["lineIndex"];
    }

    public async serialize(obj: MonitoringVacuumGripper): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(MonitoringVacuumGripper | null)> {
        const builder: MonitoringVacuumGripperBuilder = DtpsManager.monitoringVacuumGripperBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.actVerticalUp(this.deserializeActVerticalUp(json)).actVerticalDown(this.deserializeActVerticalDown(json)).actRotRight(this.deserializeActRotRight(json)).actRotLeft(this.deserializeActRotLeft(json)).actArmOut(this.deserializeActArmOut(json)).actArmIn(this.deserializeActArmIn(json)).compressorOn(this.deserializeCompressorOn(json)).valve(this.deserializeValve(json)).rotation(this.deserializeRotation(json)).height(this.deserializeHeight(json)).forward(this.deserializeForward(json)).name(this.deserializeName(json)).displayName(this.deserializeDisplayName(json)).mqttTopic(this.deserializeMqttTopic(json)).state(this.deserializeState(json)).temperature(this.deserializeTemperature(json)).rpm(this.deserializeRpm(json)).co2PerEvent(this.deserializeCo2PerEvent(json)).electricityKwhPerEvent(this.deserializeElectricityKwhPerEvent(json)).lastMaintenance(this.deserializeLastMaintenance(json)).maintenanceDue(this.deserializeMaintenanceDue(json)).registrationIndex(this.deserializeRegistrationIndex(json)).lineIndex(this.deserializeLineIndex(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: MonitoringVacuumGripper, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeActVerticalUp(obj, jsonPrinter);
        this.serializeActVerticalDown(obj, jsonPrinter);
        this.serializeActRotRight(obj, jsonPrinter);
        this.serializeActRotLeft(obj, jsonPrinter);
        this.serializeActArmOut(obj, jsonPrinter);
        this.serializeActArmIn(obj, jsonPrinter);
        this.serializeCompressorOn(obj, jsonPrinter);
        this.serializeValve(obj, jsonPrinter);
        this.serializeRotation(obj, jsonPrinter);
        this.serializeHeight(obj, jsonPrinter);
        this.serializeForward(obj, jsonPrinter);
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

    public async fromJson(jsonElement: any): Promise<(MonitoringVacuumGripper | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: MonitoringVacuumGripper, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: MonitoringVacuumGripperBuilder, json: any) {
    }

    constructor() {
    }
}
MonitoringVacuumGripperDeSer["__class"] = "dtps.MonitoringVacuumGripperDeSer";
MonitoringVacuumGripperDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { DtpsManager } from 'dtps/DtpsManager';


import { MonitoringVacuumGripperBuilder } from 'dtps/MonitoringVacuumGripperBuilder';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

