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

export class MultiProcessingTwinDeSer implements JsonDeSer<MultiProcessingTwin> {
    serializeGripperPosition(obj: MultiProcessingTwin, printer: JsonPrinter) {
        printer.member("gripperPosition", /* Enum.name */GripperPosition[obj.getGripperPosition()]);
    }

    deserializeGripperPosition(json: any): GripperPosition {
        return /* Enum.valueOf */<any>GripperPosition[/* getValue *//* getAsJsonString *//* getMember */json["gripperPosition"]];
    }

    serializeTurntablePosVacuum(obj: MultiProcessingTwin, printer: JsonPrinter) {
        printer.member("turntablePosVacuum", obj.isTurntablePosVacuum());
    }

    deserializeTurntablePosVacuum(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["turntablePosVacuum"];
    }

    serializeTurntablePosBelt(obj: MultiProcessingTwin, printer: JsonPrinter) {
        printer.member("turntablePosBelt", obj.isTurntablePosBelt());
    }

    deserializeTurntablePosBelt(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["turntablePosBelt"];
    }

    serializeTurntablePosSaw(obj: MultiProcessingTwin, printer: JsonPrinter) {
        printer.member("turntablePosSaw", obj.isTurntablePosSaw());
    }

    deserializeTurntablePosSaw(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["turntablePosSaw"];
    }

    serializeSensOven(obj: MultiProcessingTwin, printer: JsonPrinter) {
        printer.member("sensOven", obj.isSensOven());
    }

    deserializeSensOven(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["sensOven"];
    }

    serializeOvenLight(obj: MultiProcessingTwin, printer: JsonPrinter) {
        printer.member("ovenLight", obj.isOvenLight());
    }

    deserializeOvenLight(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["ovenLight"];
    }

    serializeCompressorOn(obj: MultiProcessingTwin, printer: JsonPrinter) {
        printer.member("compressorOn", obj.isCompressorOn());
    }

    deserializeCompressorOn(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["compressorOn"];
    }

    serializeMachineName(obj: MultiProcessingTwin, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    serializeState(obj: MultiProcessingTwin, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    async serializeTimestamp(obj: MultiProcessingTwin, printer: JsonPrinter) {
        printer.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(obj.getTimestamp(), "java.time.LocalDateTime"))));
    }

    async deserializeTimestamp(json: any): Promise<Date> {
        const value: any = /* getMember */json["timestamp"];
        return ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) : null);
    }

    public async serialize(obj: MultiProcessingTwin): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(MultiProcessingTwin | null)> {
        const builder: MultiProcessingTwinBuilder = FtdtManager.multiProcessingTwinBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.gripperPosition(this.deserializeGripperPosition(json)).turntablePosVacuum(this.deserializeTurntablePosVacuum(json)).turntablePosBelt(this.deserializeTurntablePosBelt(json)).turntablePosSaw(this.deserializeTurntablePosSaw(json)).sensOven(this.deserializeSensOven(json)).ovenLight(this.deserializeOvenLight(json)).compressorOn(this.deserializeCompressorOn(json)).machineName(this.deserializeMachineName(json)).state(this.deserializeState(json)).timestamp((await this.deserializeTimestamp(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: MultiProcessingTwin, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeGripperPosition(obj, jsonPrinter);
        this.serializeTurntablePosVacuum(obj, jsonPrinter);
        this.serializeTurntablePosBelt(obj, jsonPrinter);
        this.serializeTurntablePosSaw(obj, jsonPrinter);
        this.serializeSensOven(obj, jsonPrinter);
        this.serializeOvenLight(obj, jsonPrinter);
        this.serializeCompressorOn(obj, jsonPrinter);
        this.serializeMachineName(obj, jsonPrinter);
        this.serializeState(obj, jsonPrinter);
        await this.serializeTimestamp(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(MultiProcessingTwin | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: MultiProcessingTwin, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: MultiProcessingTwinBuilder, json: any) {
    }

    constructor() {
    }
}
MultiProcessingTwinDeSer["__class"] = "ftdt.MultiProcessingTwinDeSer";
MultiProcessingTwinDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { MultiProcessingTwinBuilder } from 'ftdt/MultiProcessingTwinBuilder';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';


import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { MachineState } from 'ftdt/MachineState';


import { GripperPosition } from 'ftdt/GripperPosition';

