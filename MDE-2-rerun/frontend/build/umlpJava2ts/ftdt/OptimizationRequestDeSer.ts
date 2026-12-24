/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { JsonDeSer } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class OptimizationRequestDeSer implements JsonDeSer<OptimizationRequest> {
    serializeRunId(obj: OptimizationRequest, printer: JsonPrinter) {
        printer.member("runId", obj.getRunId());
    }

    deserializeRunId(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["runId"];
    }

    serializeFixG(obj: OptimizationRequest, printer: JsonPrinter) {
        printer.member("fixG", obj.isFixG());
    }

    deserializeFixG(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["fixG"];
    }

    serializeFixMSortingLine01(obj: OptimizationRequest, printer: JsonPrinter) {
        printer.member("fixMSortingLine01", obj.isFixMSortingLine01());
    }

    deserializeFixMSortingLine01(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["fixMSortingLine01"];
    }

    serializeFixMVacuumGripper02(obj: OptimizationRequest, printer: JsonPrinter) {
        printer.member("fixMVacuumGripper02", obj.isFixMVacuumGripper02());
    }

    deserializeFixMVacuumGripper02(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["fixMVacuumGripper02"];
    }

    serializeFixMConveyorBelt01(obj: OptimizationRequest, printer: JsonPrinter) {
        printer.member("fixMConveyorBelt01", obj.isFixMConveyorBelt01());
    }

    deserializeFixMConveyorBelt01(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["fixMConveyorBelt01"];
    }

    serializeFixMVacuumGripper01(obj: OptimizationRequest, printer: JsonPrinter) {
        printer.member("fixMVacuumGripper01", obj.isFixMVacuumGripper01());
    }

    deserializeFixMVacuumGripper01(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["fixMVacuumGripper01"];
    }

    serializeFixMMultiProcessing01(obj: OptimizationRequest, printer: JsonPrinter) {
        printer.member("fixMMultiProcessing01", obj.isFixMMultiProcessing01());
    }

    deserializeFixMMultiProcessing01(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["fixMMultiProcessing01"];
    }

    serializeFixMHighBay01(obj: OptimizationRequest, printer: JsonPrinter) {
        printer.member("fixMHighBay01", obj.isFixMHighBay01());
    }

    deserializeFixMHighBay01(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["fixMHighBay01"];
    }

    async serializeSuggestions(obj: OptimizationRequest, printer: JsonPrinter) {
        printer.beginArray("suggestions");
        for await(let gemId of (await await obj._internal_getSuggestionsGemList().getIDs())) {
                        {
                printer.value(gemId);
            }
        }
        printer.endArray();
    }

    async deserializeSuggestions(json: any): Promise<IUMLPList<number>> {
        const res: IUMLPList<number> = <any>(new UMLPArrayList());
        if (!/* hasMember */(json["suggestions"] != undefined && json["suggestions"] != null)){
            return res;
        }
        for await(let e of (await /* getValues *//* getAsJsonArray *//* getMember */json["suggestions"])) {
                        {
                await res.add(/* getNumberAsLong *//* getAsJsonNumber */e);
            }
        }
        return res;
    }

    public async serialize(obj: OptimizationRequest): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(OptimizationRequest | null)> {
        const builder: OptimizationRequestBuilder = FtdtManager.optimizationRequestBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        await builder.runId(this.deserializeRunId(json)).fixG(this.deserializeFixG(json)).fixMSortingLine01(this.deserializeFixMSortingLine01(json)).fixMVacuumGripper02(this.deserializeFixMVacuumGripper02(json)).fixMConveyorBelt01(this.deserializeFixMConveyorBelt01(json)).fixMVacuumGripper01(this.deserializeFixMVacuumGripper01(json)).fixMMultiProcessing01(this.deserializeFixMMultiProcessing01(json)).fixMHighBay01(this.deserializeFixMHighBay01(json)).suggestionsGemListIds((await this.deserializeSuggestions(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: OptimizationRequest, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeRunId(obj, jsonPrinter);
        this.serializeFixG(obj, jsonPrinter);
        this.serializeFixMSortingLine01(obj, jsonPrinter);
        this.serializeFixMVacuumGripper02(obj, jsonPrinter);
        this.serializeFixMConveyorBelt01(obj, jsonPrinter);
        this.serializeFixMVacuumGripper01(obj, jsonPrinter);
        this.serializeFixMMultiProcessing01(obj, jsonPrinter);
        this.serializeFixMHighBay01(obj, jsonPrinter);
        await this.serializeSuggestions(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(OptimizationRequest | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: OptimizationRequest, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: OptimizationRequestBuilder, json: any) {
    }

    constructor() {
    }
}
OptimizationRequestDeSer["__class"] = "ftdt.OptimizationRequestDeSer";
OptimizationRequestDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { OptimizationRequestBuilder } from 'ftdt/OptimizationRequestBuilder';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { Suggestion } from 'ftdt/Suggestion';

