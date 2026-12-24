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

export class SimHighBayDeSer implements JsonDeSer<SimHighBay> {
    serializeItemOnCantilever(obj: SimHighBay, printer: JsonPrinter) {
        printer.member("itemOnCantilever", obj.isItemOnCantilever());
    }

    deserializeItemOnCantilever(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["itemOnCantilever"];
    }

    serializeCranePosition(obj: SimHighBay, printer: JsonPrinter) {
        printer.member("cranePosition", /* Enum.name */SimCranePosition[obj.getCranePosition()]);
    }

    deserializeCranePosition(json: any): SimCranePosition {
        return /* Enum.valueOf */<any>SimCranePosition[/* getValue *//* getAsJsonString *//* getMember */json["cranePosition"]];
    }

    serializeStoredItems(obj: SimHighBay, printer: JsonPrinter) {
        printer.member("storedItems", obj.getStoredItems());
    }

    deserializeStoredItems(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["storedItems"];
    }

    serializeName(obj: SimHighBay, printer: JsonPrinter) {
        printer.member("name", obj.getName());
    }

    deserializeName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["name"];
    }

    serializeCurrentState(obj: SimHighBay, printer: JsonPrinter) {
        printer.member("currentState", /* Enum.name */SimMachineState[obj.getCurrentState()]);
    }

    deserializeCurrentState(json: any): SimMachineState {
        return /* Enum.valueOf */<any>SimMachineState[/* getValue *//* getAsJsonString *//* getMember */json["currentState"]];
    }

    serializeRunning(obj: SimHighBay, printer: JsonPrinter) {
        printer.member("running", obj.isRunning());
    }

    deserializeRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["running"];
    }

    serializeActionLog(obj: SimHighBay, printer: JsonPrinter) {
        printer.member("actionLog", obj.getActionLog());
    }

    deserializeActionLog(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["actionLog"];
    }

    serializeConfig(obj: SimHighBay, printer: JsonPrinter) {
        printer.member("config", obj.getConfigGem().getGemId());
    }

    async deserializeConfig(json: any): Promise<Gem<SimConfig>> {
        if (!/* hasMember */(json["config"] != undefined && json["config"] != null)){
            return <any>(new Gem<any>());
        }
        return await DtpsManager.createSimConfigGem(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["config"]);
    }

    serializeResult(obj: SimHighBay, printer: JsonPrinter) {
        printer.member("result", obj.getResultGem().getGemId());
    }

    async deserializeResult(json: any): Promise<Gem<SimMachineResult>> {
        if (!/* hasMember */(json["result"] != undefined && json["result"] != null)){
            return <any>(new Gem<any>());
        }
        return await DtpsManager.createSimMachineResultGem(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["result"]);
    }

    public async serialize(obj: SimHighBay): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SimHighBay | null)> {
        const builder: SimHighBayBuilder = DtpsManager.simHighBayBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.itemOnCantilever(this.deserializeItemOnCantilever(json)).cranePosition(this.deserializeCranePosition(json)).storedItems(this.deserializeStoredItems(json)).name(this.deserializeName(json)).currentState(this.deserializeCurrentState(json)).running(this.deserializeRunning(json)).actionLog(this.deserializeActionLog(json)).configGem((await this.deserializeConfig(json))).resultGem((await this.deserializeResult(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: SimHighBay, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeItemOnCantilever(obj, jsonPrinter);
        this.serializeCranePosition(obj, jsonPrinter);
        this.serializeStoredItems(obj, jsonPrinter);
        this.serializeName(obj, jsonPrinter);
        this.serializeCurrentState(obj, jsonPrinter);
        this.serializeRunning(obj, jsonPrinter);
        this.serializeActionLog(obj, jsonPrinter);
        this.serializeConfig(obj, jsonPrinter);
        this.serializeResult(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SimHighBay | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SimHighBay, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimHighBayBuilder, json: any) {
    }

    constructor() {
    }
}
SimHighBayDeSer["__class"] = "dtps.SimHighBayDeSer";
SimHighBayDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { SimHighBayBuilder } from 'dtps/SimHighBayBuilder';


import { DtpsManager } from 'dtps/DtpsManager';


import { SimHighBay } from 'dtps/SimHighBay';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimCranePosition } from 'dtps/SimCranePosition';


import { SimConfig } from 'dtps/SimConfig';

