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

export class SimConfigDeSer implements JsonDeSer<SimConfig> {
    serializeSpeedModifier(obj: SimConfig, printer: JsonPrinter) {
        printer.member("speedModifier", obj.getSpeedModifier());
    }

    deserializeSpeedModifier(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["speedModifier"];
    }

    serializeErrorChance(obj: SimConfig, printer: JsonPrinter) {
        printer.member("errorChance", obj.getErrorChance());
    }

    deserializeErrorChance(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["errorChance"];
    }

    serializeNonRecoverableErrorChance(obj: SimConfig, printer: JsonPrinter) {
        printer.member("nonRecoverableErrorChance", obj.getNonRecoverableErrorChance());
    }

    deserializeNonRecoverableErrorChance(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["nonRecoverableErrorChance"];
    }

    serializeMaxRetriesPerPackage(obj: SimConfig, printer: JsonPrinter) {
        printer.member("maxRetriesPerPackage", obj.getMaxRetriesPerPackage());
    }

    deserializeMaxRetriesPerPackage(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["maxRetriesPerPackage"];
    }

    serializeErrorRecoveryTimeMs(obj: SimConfig, printer: JsonPrinter) {
        printer.member("errorRecoveryTimeMs", obj.getErrorRecoveryTimeMs());
    }

    deserializeErrorRecoveryTimeMs(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["errorRecoveryTimeMs"];
    }

    serializeRandomSeed(obj: SimConfig, printer: JsonPrinter) {
        printer.member("randomSeed", obj.getRandomSeed());
    }

    deserializeRandomSeed(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["randomSeed"];
    }

    serializeRedPackagesCount(obj: SimConfig, printer: JsonPrinter) {
        printer.member("redPackagesCount", obj.getRedPackagesCount());
    }

    deserializeRedPackagesCount(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["redPackagesCount"];
    }

    serializeBluePackagesCount(obj: SimConfig, printer: JsonPrinter) {
        printer.member("bluePackagesCount", obj.getBluePackagesCount());
    }

    deserializeBluePackagesCount(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["bluePackagesCount"];
    }

    serializePackageOrder(obj: SimConfig, printer: JsonPrinter) {
        printer.member("packageOrder", /* Enum.name */SimPackageOrder[obj.getPackageOrder()]);
    }

    deserializePackageOrder(json: any): SimPackageOrder {
        return /* Enum.valueOf */<any>SimPackageOrder[/* getValue *//* getAsJsonString *//* getMember */json["packageOrder"]];
    }

    serializeVerboseLog(obj: SimConfig, printer: JsonPrinter) {
        printer.member("verboseLog", obj.isVerboseLog());
    }

    deserializeVerboseLog(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["verboseLog"];
    }

    serializeProcessName(obj: SimConfig, printer: JsonPrinter) {
        printer.member("processName", obj.getProcessName());
    }

    deserializeProcessName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["processName"];
    }

    public async serialize(obj: SimConfig): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SimConfig | null)> {
        const builder: SimConfigBuilder = DtpsManager.simConfigBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.speedModifier(this.deserializeSpeedModifier(json)).errorChance(this.deserializeErrorChance(json)).nonRecoverableErrorChance(this.deserializeNonRecoverableErrorChance(json)).maxRetriesPerPackage(this.deserializeMaxRetriesPerPackage(json)).errorRecoveryTimeMs(this.deserializeErrorRecoveryTimeMs(json)).randomSeed(this.deserializeRandomSeed(json)).redPackagesCount(this.deserializeRedPackagesCount(json)).bluePackagesCount(this.deserializeBluePackagesCount(json)).packageOrder(this.deserializePackageOrder(json)).verboseLog(this.deserializeVerboseLog(json)).processName(this.deserializeProcessName(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: SimConfig, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeSpeedModifier(obj, jsonPrinter);
        this.serializeErrorChance(obj, jsonPrinter);
        this.serializeNonRecoverableErrorChance(obj, jsonPrinter);
        this.serializeMaxRetriesPerPackage(obj, jsonPrinter);
        this.serializeErrorRecoveryTimeMs(obj, jsonPrinter);
        this.serializeRandomSeed(obj, jsonPrinter);
        this.serializeRedPackagesCount(obj, jsonPrinter);
        this.serializeBluePackagesCount(obj, jsonPrinter);
        this.serializePackageOrder(obj, jsonPrinter);
        this.serializeVerboseLog(obj, jsonPrinter);
        this.serializeProcessName(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SimConfig | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SimConfig, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimConfigBuilder, json: any) {
    }

    constructor() {
    }
}
SimConfigDeSer["__class"] = "dtps.SimConfigDeSer";
SimConfigDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { DtpsManager } from 'dtps/DtpsManager';


import { SimConfigBuilder } from 'dtps/SimConfigBuilder';


import { SimConfig } from 'dtps/SimConfig';


import { SimPackageOrder } from 'dtps/SimPackageOrder';

