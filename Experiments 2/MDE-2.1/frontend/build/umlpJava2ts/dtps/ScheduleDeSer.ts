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

export class ScheduleDeSer implements JsonDeSer<Schedule> {
    serializeDescription(obj: Schedule, printer: JsonPrinter) {
        printer.member("description", obj.getDescription());
    }

    deserializeDescription(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["description"];
    }

    serializeMachine(obj: Schedule, printer: JsonPrinter) {
        printer.member("machine", obj.getMachine());
    }

    deserializeMachine(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machine"];
    }

    serializeDuration(obj: Schedule, printer: JsonPrinter) {
        printer.member("duration", obj.getDuration());
    }

    deserializeDuration(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["duration"];
    }

    serializeDurationUnit(obj: Schedule, printer: JsonPrinter) {
        printer.member("durationUnit", /* Enum.name */ScheduleDurationUnit[obj.getDurationUnit()]);
    }

    deserializeDurationUnit(json: any): ScheduleDurationUnit {
        return /* Enum.valueOf */<any>ScheduleDurationUnit[/* getValue *//* getAsJsonString *//* getMember */json["durationUnit"]];
    }

    serializeRepeatEvery(obj: Schedule, printer: JsonPrinter) {
        printer.member("repeatEvery", obj.getRepeatEvery());
    }

    deserializeRepeatEvery(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["repeatEvery"];
    }

    serializeRepeatUnit(obj: Schedule, printer: JsonPrinter) {
        printer.member("repeatUnit", /* Enum.name */ScheduleRepeatUnit[obj.getRepeatUnit()]);
    }

    deserializeRepeatUnit(json: any): ScheduleRepeatUnit {
        return /* Enum.valueOf */<any>ScheduleRepeatUnit[/* getValue *//* getAsJsonString *//* getMember */json["repeatUnit"]];
    }

    serializeStartTime(obj: Schedule, printer: JsonPrinter) {
        printer.member("startTime", obj.getStartTime());
    }

    deserializeStartTime(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["startTime"];
    }

    serializeExactTimeSpecified(obj: Schedule, printer: JsonPrinter) {
        printer.member("exactTimeSpecified", obj.isExactTimeSpecified());
    }

    deserializeExactTimeSpecified(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["exactTimeSpecified"];
    }

    serializeApplyToMonitoring(obj: Schedule, printer: JsonPrinter) {
        printer.member("applyToMonitoring", obj.isApplyToMonitoring());
    }

    deserializeApplyToMonitoring(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["applyToMonitoring"];
    }

    public async serialize(obj: Schedule): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(Schedule | null)> {
        const builder: ScheduleBuilder = DtpsManager.scheduleBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.description(this.deserializeDescription(json)).machine(this.deserializeMachine(json)).duration(this.deserializeDuration(json)).durationUnit(this.deserializeDurationUnit(json)).repeatEvery(this.deserializeRepeatEvery(json)).repeatUnit(this.deserializeRepeatUnit(json)).startTime(this.deserializeStartTime(json)).exactTimeSpecified(this.deserializeExactTimeSpecified(json)).applyToMonitoring(this.deserializeApplyToMonitoring(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: Schedule, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeDescription(obj, jsonPrinter);
        this.serializeMachine(obj, jsonPrinter);
        this.serializeDuration(obj, jsonPrinter);
        this.serializeDurationUnit(obj, jsonPrinter);
        this.serializeRepeatEvery(obj, jsonPrinter);
        this.serializeRepeatUnit(obj, jsonPrinter);
        this.serializeStartTime(obj, jsonPrinter);
        this.serializeExactTimeSpecified(obj, jsonPrinter);
        this.serializeApplyToMonitoring(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(Schedule | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: Schedule, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: ScheduleBuilder, json: any) {
    }

    constructor() {
    }
}
ScheduleDeSer["__class"] = "dtps.ScheduleDeSer";
ScheduleDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { DtpsManager } from 'dtps/DtpsManager';


import { ScheduleBuilder } from 'dtps/ScheduleBuilder';


import { Schedule } from 'dtps/Schedule';


import { ScheduleRepeatUnit } from 'dtps/ScheduleRepeatUnit';


import { ScheduleDurationUnit } from 'dtps/ScheduleDurationUnit';

