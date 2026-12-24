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

export class MachineResultDeSer implements JsonDeSer<MachineResult> {
    serializeMachineName(obj: MachineResult, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    serializeEnergy(obj: MachineResult, printer: JsonPrinter) {
        printer.member("energy", obj.getEnergy());
    }

    deserializeEnergy(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["energy"];
    }

    serializeOverheatingCounter(obj: MachineResult, printer: JsonPrinter) {
        printer.member("overheatingCounter", obj.getOverheatingCounter());
    }

    deserializeOverheatingCounter(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["overheatingCounter"];
    }

    serializeProcessedSteps(obj: MachineResult, printer: JsonPrinter) {
        printer.member("processedSteps", obj.getProcessedSteps());
    }

    deserializeProcessedSteps(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["processedSteps"];
    }

    public async serialize(obj: MachineResult): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(MachineResult | null)> {
        const builder: MachineResultBuilder = FtdtManager.machineResultBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.machineName(this.deserializeMachineName(json)).energy(this.deserializeEnergy(json)).overheatingCounter(this.deserializeOverheatingCounter(json)).processedSteps(this.deserializeProcessedSteps(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: MachineResult, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeMachineName(obj, jsonPrinter);
        this.serializeEnergy(obj, jsonPrinter);
        this.serializeOverheatingCounter(obj, jsonPrinter);
        this.serializeProcessedSteps(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(MachineResult | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: MachineResult, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: MachineResultBuilder, json: any) {
    }

    constructor() {
    }
}
MachineResultDeSer["__class"] = "ftdt.MachineResultDeSer";
MachineResultDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { MachineResultBuilder } from 'ftdt/MachineResultBuilder';


import { MachineResult } from 'ftdt/MachineResult';

