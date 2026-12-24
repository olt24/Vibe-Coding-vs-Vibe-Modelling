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

export class OptimizationServiceDeSer implements JsonDeSer<OptimizationService> {
    public async serialize(obj: OptimizationService): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(OptimizationService | null)> {
        const builder: OptimizationServiceBuilder = FtdtManager.optimizationServiceBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: OptimizationService, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(OptimizationService | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: OptimizationService, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: OptimizationServiceBuilder, json: any) {
    }

    constructor() {
    }
}
OptimizationServiceDeSer["__class"] = "ftdt.OptimizationServiceDeSer";
OptimizationServiceDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { OptimizationServiceBuilder } from 'ftdt/OptimizationServiceBuilder';


import { OptimizationService } from 'ftdt/OptimizationService';

