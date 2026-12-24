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

export class SimPackageDeSer implements JsonDeSer<SimPackage> {
    serializePackageId(obj: SimPackage, printer: JsonPrinter) {
        printer.member("packageId", obj.getPackageId());
    }

    deserializePackageId(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["packageId"];
    }

    serializeColour(obj: SimPackage, printer: JsonPrinter) {
        printer.member("colour", /* Enum.name */Colour[obj.getColour()]);
    }

    deserializeColour(json: any): Colour {
        return /* Enum.valueOf */<any>Colour[/* getValue *//* getAsJsonString *//* getMember */json["colour"]];
    }

    serializeMachineName(obj: SimPackage, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    serializeProgressPercent(obj: SimPackage, printer: JsonPrinter) {
        printer.member("progressPercent", obj.getProgressPercent());
    }

    deserializeProgressPercent(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["progressPercent"];
    }

    serializeCompleted(obj: SimPackage, printer: JsonPrinter) {
        printer.member("completed", obj.isCompleted());
    }

    deserializeCompleted(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["completed"];
    }

    public async serialize(obj: SimPackage): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SimPackage | null)> {
        const builder: SimPackageBuilder = FtdtManager.simPackageBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.packageId(this.deserializePackageId(json)).colour(this.deserializeColour(json)).machineName(this.deserializeMachineName(json)).progressPercent(this.deserializeProgressPercent(json)).completed(this.deserializeCompleted(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: SimPackage, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializePackageId(obj, jsonPrinter);
        this.serializeColour(obj, jsonPrinter);
        this.serializeMachineName(obj, jsonPrinter);
        this.serializeProgressPercent(obj, jsonPrinter);
        this.serializeCompleted(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SimPackage | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SimPackage, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimPackageBuilder, json: any) {
    }

    constructor() {
    }
}
SimPackageDeSer["__class"] = "ftdt.SimPackageDeSer";
SimPackageDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SimPackageBuilder } from 'ftdt/SimPackageBuilder';


import { SimPackage } from 'ftdt/SimPackage';


import { Colour } from 'ftdt/Colour';

