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

export class GlobalStatsDeSer implements JsonDeSer<GlobalStats> {
    serializeHealthScore(obj: GlobalStats, printer: JsonPrinter) {
        printer.member("healthScore", obj.getHealthScore());
    }

    deserializeHealthScore(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["healthScore"];
    }

    serializeTotalCo2Emissions(obj: GlobalStats, printer: JsonPrinter) {
        printer.member("totalCo2Emissions", obj.getTotalCo2Emissions());
    }

    deserializeTotalCo2Emissions(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["totalCo2Emissions"];
    }

    serializeTotalEnergyConsumption(obj: GlobalStats, printer: JsonPrinter) {
        printer.member("totalEnergyConsumption", obj.getTotalEnergyConsumption());
    }

    deserializeTotalEnergyConsumption(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["totalEnergyConsumption"];
    }

    public async serialize(obj: GlobalStats): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(GlobalStats | null)> {
        const builder: GlobalStatsBuilder = DtpsManager.globalStatsBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.healthScore(this.deserializeHealthScore(json)).totalCo2Emissions(this.deserializeTotalCo2Emissions(json)).totalEnergyConsumption(this.deserializeTotalEnergyConsumption(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: GlobalStats, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeHealthScore(obj, jsonPrinter);
        this.serializeTotalCo2Emissions(obj, jsonPrinter);
        this.serializeTotalEnergyConsumption(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(GlobalStats | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: GlobalStats, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: GlobalStatsBuilder, json: any) {
    }

    constructor() {
    }
}
GlobalStatsDeSer["__class"] = "dtps.GlobalStatsDeSer";
GlobalStatsDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { DtpsManager } from 'dtps/DtpsManager';


import { GlobalStatsBuilder } from 'dtps/GlobalStatsBuilder';


import { GlobalStats } from 'dtps/GlobalStats';

