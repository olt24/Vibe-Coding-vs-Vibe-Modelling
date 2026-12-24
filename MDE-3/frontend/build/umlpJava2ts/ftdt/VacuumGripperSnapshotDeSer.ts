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

export class VacuumGripperSnapshotDeSer implements JsonDeSer<VacuumGripperSnapshot> {
    serializeRotation(obj: VacuumGripperSnapshot, printer: JsonPrinter) {
        printer.member("rotation", obj.getRotation());
    }

    deserializeRotation(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["rotation"];
    }

    serializeHeight(obj: VacuumGripperSnapshot, printer: JsonPrinter) {
        printer.member("height", obj.getHeight());
    }

    deserializeHeight(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["height"];
    }

    serializeForward(obj: VacuumGripperSnapshot, printer: JsonPrinter) {
        printer.member("forward", obj.getForward());
    }

    deserializeForward(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["forward"];
    }

    serializeMachineName(obj: VacuumGripperSnapshot, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    serializeState(obj: VacuumGripperSnapshot, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    async serializeTimestamp(obj: VacuumGripperSnapshot, printer: JsonPrinter) {
        printer.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(obj.getTimestamp(), "java.time.LocalDateTime"))));
    }

    async deserializeTimestamp(json: any): Promise<Date> {
        const value: any = /* getMember */json["timestamp"];
        return ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) : null);
    }

    public async serialize(obj: VacuumGripperSnapshot): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(VacuumGripperSnapshot | null)> {
        const builder: VacuumGripperSnapshotBuilder = FtdtManager.vacuumGripperSnapshotBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.rotation(this.deserializeRotation(json)).height(this.deserializeHeight(json)).forward(this.deserializeForward(json)).machineName(this.deserializeMachineName(json)).state(this.deserializeState(json)).timestamp((await this.deserializeTimestamp(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: VacuumGripperSnapshot, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeRotation(obj, jsonPrinter);
        this.serializeHeight(obj, jsonPrinter);
        this.serializeForward(obj, jsonPrinter);
        this.serializeMachineName(obj, jsonPrinter);
        this.serializeState(obj, jsonPrinter);
        await this.serializeTimestamp(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(VacuumGripperSnapshot | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: VacuumGripperSnapshot, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: VacuumGripperSnapshotBuilder, json: any) {
    }

    constructor() {
    }
}
VacuumGripperSnapshotDeSer["__class"] = "ftdt.VacuumGripperSnapshotDeSer";
VacuumGripperSnapshotDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { VacuumGripperSnapshotBuilder } from 'ftdt/VacuumGripperSnapshotBuilder';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { MachineState } from 'ftdt/MachineState';

