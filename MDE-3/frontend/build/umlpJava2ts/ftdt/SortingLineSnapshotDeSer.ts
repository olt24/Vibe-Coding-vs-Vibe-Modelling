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

export class SortingLineSnapshotDeSer implements JsonDeSer<SortingLineSnapshot> {
    serializeConveyorRunning(obj: SortingLineSnapshot, printer: JsonPrinter) {
        printer.member("conveyorRunning", obj.isConveyorRunning());
    }

    deserializeConveyorRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["conveyorRunning"];
    }

    serializeColorPresent(obj: SortingLineSnapshot, printer: JsonPrinter) {
        printer.member("colorPresent", /* Enum.name */Colour[obj.getColorPresent()]);
    }

    deserializeColorPresent(json: any): Colour {
        return /* Enum.valueOf */<any>Colour[/* getValue *//* getAsJsonString *//* getMember */json["colorPresent"]];
    }

    serializeEjectedToBranch(obj: SortingLineSnapshot, printer: JsonPrinter) {
        printer.member("ejectedToBranch", /* Enum.name */Branch[obj.getEjectedToBranch()]);
    }

    deserializeEjectedToBranch(json: any): Branch {
        return /* Enum.valueOf */<any>Branch[/* getValue *//* getAsJsonString *//* getMember */json["ejectedToBranch"]];
    }

    serializeMachineName(obj: SortingLineSnapshot, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    serializeState(obj: SortingLineSnapshot, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    async serializeTimestamp(obj: SortingLineSnapshot, printer: JsonPrinter) {
        printer.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(obj.getTimestamp(), "java.time.LocalDateTime"))));
    }

    async deserializeTimestamp(json: any): Promise<Date> {
        const value: any = /* getMember */json["timestamp"];
        return ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) : null);
    }

    public async serialize(obj: SortingLineSnapshot): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SortingLineSnapshot | null)> {
        const builder: SortingLineSnapshotBuilder = FtdtManager.sortingLineSnapshotBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.conveyorRunning(this.deserializeConveyorRunning(json)).colorPresent(this.deserializeColorPresent(json)).ejectedToBranch(this.deserializeEjectedToBranch(json)).machineName(this.deserializeMachineName(json)).state(this.deserializeState(json)).timestamp((await this.deserializeTimestamp(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: SortingLineSnapshot, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeConveyorRunning(obj, jsonPrinter);
        this.serializeColorPresent(obj, jsonPrinter);
        this.serializeEjectedToBranch(obj, jsonPrinter);
        this.serializeMachineName(obj, jsonPrinter);
        this.serializeState(obj, jsonPrinter);
        await this.serializeTimestamp(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SortingLineSnapshot | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SortingLineSnapshot, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SortingLineSnapshotBuilder, json: any) {
    }

    constructor() {
    }
}
SortingLineSnapshotDeSer["__class"] = "ftdt.SortingLineSnapshotDeSer";
SortingLineSnapshotDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SortingLineSnapshotBuilder } from 'ftdt/SortingLineSnapshotBuilder';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { SortingLineData } from 'ftdt/SortingLineData';


import { MachineState } from 'ftdt/MachineState';


import { Colour } from 'ftdt/Colour';


import { Branch } from 'ftdt/Branch';

