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

export class ActivitySampleDeSer implements JsonDeSer<ActivitySample> {
    serializeMachineName(obj: ActivitySample, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    async serializeTimestamp(obj: ActivitySample, printer: JsonPrinter) {
        printer.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(obj.getTimestamp(), "java.time.LocalDateTime"))));
    }

    async deserializeTimestamp(json: any): Promise<Date> {
        const value: any = /* getMember */json["timestamp"];
        return ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) : null);
    }

    serializeRunning(obj: ActivitySample, printer: JsonPrinter) {
        printer.member("running", obj.isRunning());
    }

    deserializeRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["running"];
    }

    serializeSimulated(obj: ActivitySample, printer: JsonPrinter) {
        printer.member("simulated", obj.isSimulated());
    }

    deserializeSimulated(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["simulated"];
    }

    public async serialize(obj: ActivitySample): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(ActivitySample | null)> {
        const builder: ActivitySampleBuilder = FtdtManager.activitySampleBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.machineName(this.deserializeMachineName(json)).timestamp((await this.deserializeTimestamp(json))).running(this.deserializeRunning(json)).simulated(this.deserializeSimulated(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: ActivitySample, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeMachineName(obj, jsonPrinter);
        await this.serializeTimestamp(obj, jsonPrinter);
        this.serializeRunning(obj, jsonPrinter);
        this.serializeSimulated(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(ActivitySample | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: ActivitySample, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: ActivitySampleBuilder, json: any) {
    }

    constructor() {
    }
}
ActivitySampleDeSer["__class"] = "ftdt.ActivitySampleDeSer";
ActivitySampleDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { ActivitySampleBuilder } from 'ftdt/ActivitySampleBuilder';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';


import { ActivitySample } from 'ftdt/ActivitySample';

