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

export class HighBaySnapshotDeSer implements JsonDeSer<HighBaySnapshot> {
    serializeCantileverForward(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.member("cantileverForward", obj.isCantileverForward());
    }

    deserializeCantileverForward(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["cantileverForward"];
    }

    serializeCantileverBackward(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.member("cantileverBackward", obj.isCantileverBackward());
    }

    deserializeCantileverBackward(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["cantileverBackward"];
    }

    serializeCantileverUp(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.member("cantileverUp", obj.isCantileverUp());
    }

    deserializeCantileverUp(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["cantileverUp"];
    }

    serializeCantileverDown(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.member("cantileverDown", obj.isCantileverDown());
    }

    deserializeCantileverDown(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["cantileverDown"];
    }

    serializeConveyorForward(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.member("conveyorForward", obj.isConveyorForward());
    }

    deserializeConveyorForward(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["conveyorForward"];
    }

    serializeConveyorBackward(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.member("conveyorBackward", obj.isConveyorBackward());
    }

    deserializeConveyorBackward(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["conveyorBackward"];
    }

    serializeHorizontal(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.member("horizontal", obj.getHorizontal());
    }

    deserializeHorizontal(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["horizontal"];
    }

    serializeHeight(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.member("height", obj.getHeight());
    }

    deserializeHeight(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["height"];
    }

    serializeMachineName(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    serializeState(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    async serializeTimestamp(obj: HighBaySnapshot, printer: JsonPrinter) {
        printer.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(obj.getTimestamp(), "java.time.LocalDateTime"))));
    }

    async deserializeTimestamp(json: any): Promise<Date> {
        const value: any = /* getMember */json["timestamp"];
        return ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) : null);
    }

    public async serialize(obj: HighBaySnapshot): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(HighBaySnapshot | null)> {
        const builder: HighBaySnapshotBuilder = FtdtManager.highBaySnapshotBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.cantileverForward(this.deserializeCantileverForward(json)).cantileverBackward(this.deserializeCantileverBackward(json)).cantileverUp(this.deserializeCantileverUp(json)).cantileverDown(this.deserializeCantileverDown(json)).conveyorForward(this.deserializeConveyorForward(json)).conveyorBackward(this.deserializeConveyorBackward(json)).horizontal(this.deserializeHorizontal(json)).height(this.deserializeHeight(json)).machineName(this.deserializeMachineName(json)).state(this.deserializeState(json)).timestamp((await this.deserializeTimestamp(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: HighBaySnapshot, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeCantileverForward(obj, jsonPrinter);
        this.serializeCantileverBackward(obj, jsonPrinter);
        this.serializeCantileverUp(obj, jsonPrinter);
        this.serializeCantileverDown(obj, jsonPrinter);
        this.serializeConveyorForward(obj, jsonPrinter);
        this.serializeConveyorBackward(obj, jsonPrinter);
        this.serializeHorizontal(obj, jsonPrinter);
        this.serializeHeight(obj, jsonPrinter);
        this.serializeMachineName(obj, jsonPrinter);
        this.serializeState(obj, jsonPrinter);
        await this.serializeTimestamp(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(HighBaySnapshot | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: HighBaySnapshot, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: HighBaySnapshotBuilder, json: any) {
    }

    constructor() {
    }
}
HighBaySnapshotDeSer["__class"] = "ftdt.HighBaySnapshotDeSer";
HighBaySnapshotDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { HighBaySnapshotBuilder } from 'ftdt/HighBaySnapshotBuilder';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { MachineState } from 'ftdt/MachineState';


import { HighBayData } from 'ftdt/HighBayData';

