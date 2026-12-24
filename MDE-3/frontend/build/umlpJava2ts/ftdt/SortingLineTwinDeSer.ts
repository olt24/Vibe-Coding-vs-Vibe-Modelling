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

export class SortingLineTwinDeSer implements JsonDeSer<SortingLineTwin> {
    serializeConveyorRunning(obj: SortingLineTwin, printer: JsonPrinter) {
        printer.member("conveyorRunning", obj.isConveyorRunning());
    }

    deserializeConveyorRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["conveyorRunning"];
    }

    serializeColorPresent(obj: SortingLineTwin, printer: JsonPrinter) {
        printer.member("colorPresent", /* Enum.name */Colour[obj.getColorPresent()]);
    }

    deserializeColorPresent(json: any): Colour {
        return /* Enum.valueOf */<any>Colour[/* getValue *//* getAsJsonString *//* getMember */json["colorPresent"]];
    }

    serializeEjectedToBranch(obj: SortingLineTwin, printer: JsonPrinter) {
        printer.member("ejectedToBranch", /* Enum.name */Branch[obj.getEjectedToBranch()]);
    }

    deserializeEjectedToBranch(json: any): Branch {
        return /* Enum.valueOf */<any>Branch[/* getValue *//* getAsJsonString *//* getMember */json["ejectedToBranch"]];
    }

    serializeMachineName(obj: SortingLineTwin, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    serializeState(obj: SortingLineTwin, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    async serializeTimestamp(obj: SortingLineTwin, printer: JsonPrinter) {
        printer.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(obj.getTimestamp(), "java.time.LocalDateTime"))));
    }

    async deserializeTimestamp(json: any): Promise<Date> {
        const value: any = /* getMember */json["timestamp"];
        return ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) : null);
    }

    public async serialize(obj: SortingLineTwin): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SortingLineTwin | null)> {
        const builder: SortingLineTwinBuilder = FtdtManager.sortingLineTwinBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.conveyorRunning(this.deserializeConveyorRunning(json)).colorPresent(this.deserializeColorPresent(json)).ejectedToBranch(this.deserializeEjectedToBranch(json)).machineName(this.deserializeMachineName(json)).state(this.deserializeState(json)).timestamp((await this.deserializeTimestamp(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: SortingLineTwin, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeConveyorRunning(obj, jsonPrinter);
        this.serializeColorPresent(obj, jsonPrinter);
        this.serializeEjectedToBranch(obj, jsonPrinter);
        this.serializeMachineName(obj, jsonPrinter);
        this.serializeState(obj, jsonPrinter);
        await this.serializeTimestamp(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SortingLineTwin | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SortingLineTwin, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SortingLineTwinBuilder, json: any) {
    }

    constructor() {
    }
}
SortingLineTwinDeSer["__class"] = "ftdt.SortingLineTwinDeSer";
SortingLineTwinDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SortingLineTwinBuilder } from 'ftdt/SortingLineTwinBuilder';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { SortingLineData } from 'ftdt/SortingLineData';


import { MachineState } from 'ftdt/MachineState';


import { Colour } from 'ftdt/Colour';


import { Branch } from 'ftdt/Branch';

