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

export class ConveyorBeltSnapshotDeSer implements JsonDeSer<ConveyorBeltSnapshot> {
    serializeForward(obj: ConveyorBeltSnapshot, printer: JsonPrinter) {
        printer.member("forward", obj.isForward());
    }

    deserializeForward(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["forward"];
    }

    serializeConveyorRunning(obj: ConveyorBeltSnapshot, printer: JsonPrinter) {
        printer.member("conveyorRunning", obj.isConveyorRunning());
    }

    deserializeConveyorRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["conveyorRunning"];
    }

    serializeMachineName(obj: ConveyorBeltSnapshot, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    serializeState(obj: ConveyorBeltSnapshot, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    async serializeTimestamp(obj: ConveyorBeltSnapshot, printer: JsonPrinter) {
        printer.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(obj.getTimestamp(), "java.time.LocalDateTime"))));
    }

    async deserializeTimestamp(json: any): Promise<Date> {
        const value: any = /* getMember */json["timestamp"];
        return ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) : null);
    }

    public async serialize(obj: ConveyorBeltSnapshot): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(ConveyorBeltSnapshot | null)> {
        const builder: ConveyorBeltSnapshotBuilder = FtdtManager.conveyorBeltSnapshotBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.forward(this.deserializeForward(json)).conveyorRunning(this.deserializeConveyorRunning(json)).machineName(this.deserializeMachineName(json)).state(this.deserializeState(json)).timestamp((await this.deserializeTimestamp(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: ConveyorBeltSnapshot, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeForward(obj, jsonPrinter);
        this.serializeConveyorRunning(obj, jsonPrinter);
        this.serializeMachineName(obj, jsonPrinter);
        this.serializeState(obj, jsonPrinter);
        await this.serializeTimestamp(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(ConveyorBeltSnapshot | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: ConveyorBeltSnapshot, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: ConveyorBeltSnapshotBuilder, json: any) {
    }

    constructor() {
    }
}
ConveyorBeltSnapshotDeSer["__class"] = "ftdt.ConveyorBeltSnapshotDeSer";
ConveyorBeltSnapshotDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { ConveyorBeltSnapshotBuilder } from 'ftdt/ConveyorBeltSnapshotBuilder';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';


import { MachineState } from 'ftdt/MachineState';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';

