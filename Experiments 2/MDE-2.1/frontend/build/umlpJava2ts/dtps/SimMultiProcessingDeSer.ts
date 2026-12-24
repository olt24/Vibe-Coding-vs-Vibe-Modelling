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

export class SimMultiProcessingDeSer implements JsonDeSer<SimMultiProcessing> {
    serializeOvenLight(obj: SimMultiProcessing, printer: JsonPrinter) {
        printer.member("ovenLight", obj.isOvenLight());
    }

    deserializeOvenLight(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["ovenLight"];
    }

    serializeItemInOven(obj: SimMultiProcessing, printer: JsonPrinter) {
        printer.member("itemInOven", obj.isItemInOven());
    }

    deserializeItemInOven(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["itemInOven"];
    }

    serializeSawRunning(obj: SimMultiProcessing, printer: JsonPrinter) {
        printer.member("sawRunning", obj.isSawRunning());
    }

    deserializeSawRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["sawRunning"];
    }

    serializeTurntablePosition(obj: SimMultiProcessing, printer: JsonPrinter) {
        printer.member("turntablePosition", /* Enum.name */SimTurntablePosition[obj.getTurntablePosition()]);
    }

    deserializeTurntablePosition(json: any): SimTurntablePosition {
        return /* Enum.valueOf */<any>SimTurntablePosition[/* getValue *//* getAsJsonString *//* getMember */json["turntablePosition"]];
    }

    serializeName(obj: SimMultiProcessing, printer: JsonPrinter) {
        printer.member("name", obj.getName());
    }

    deserializeName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["name"];
    }

    serializeCurrentState(obj: SimMultiProcessing, printer: JsonPrinter) {
        printer.member("currentState", /* Enum.name */SimMachineState[obj.getCurrentState()]);
    }

    deserializeCurrentState(json: any): SimMachineState {
        return /* Enum.valueOf */<any>SimMachineState[/* getValue *//* getAsJsonString *//* getMember */json["currentState"]];
    }

    serializeRunning(obj: SimMultiProcessing, printer: JsonPrinter) {
        printer.member("running", obj.isRunning());
    }

    deserializeRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["running"];
    }

    serializeActionLog(obj: SimMultiProcessing, printer: JsonPrinter) {
        printer.member("actionLog", obj.getActionLog());
    }

    deserializeActionLog(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["actionLog"];
    }

    serializeConfig(obj: SimMultiProcessing, printer: JsonPrinter) {
        printer.member("config", obj.getConfigGem().getGemId());
    }

    async deserializeConfig(json: any): Promise<Gem<SimConfig>> {
        if (!/* hasMember */(json["config"] != undefined && json["config"] != null)){
            return <any>(new Gem<any>());
        }
        return await DtpsManager.createSimConfigGem(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["config"]);
    }

    serializeResult(obj: SimMultiProcessing, printer: JsonPrinter) {
        printer.member("result", obj.getResultGem().getGemId());
    }

    async deserializeResult(json: any): Promise<Gem<SimMachineResult>> {
        if (!/* hasMember */(json["result"] != undefined && json["result"] != null)){
            return <any>(new Gem<any>());
        }
        return await DtpsManager.createSimMachineResultGem(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["result"]);
    }

    public async serialize(obj: SimMultiProcessing): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SimMultiProcessing | null)> {
        const builder: SimMultiProcessingBuilder = DtpsManager.simMultiProcessingBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.ovenLight(this.deserializeOvenLight(json)).itemInOven(this.deserializeItemInOven(json)).sawRunning(this.deserializeSawRunning(json)).turntablePosition(this.deserializeTurntablePosition(json)).name(this.deserializeName(json)).currentState(this.deserializeCurrentState(json)).running(this.deserializeRunning(json)).actionLog(this.deserializeActionLog(json)).configGem((await this.deserializeConfig(json))).resultGem((await this.deserializeResult(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: SimMultiProcessing, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeOvenLight(obj, jsonPrinter);
        this.serializeItemInOven(obj, jsonPrinter);
        this.serializeSawRunning(obj, jsonPrinter);
        this.serializeTurntablePosition(obj, jsonPrinter);
        this.serializeName(obj, jsonPrinter);
        this.serializeCurrentState(obj, jsonPrinter);
        this.serializeRunning(obj, jsonPrinter);
        this.serializeActionLog(obj, jsonPrinter);
        this.serializeConfig(obj, jsonPrinter);
        this.serializeResult(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SimMultiProcessing | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SimMultiProcessing, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimMultiProcessingBuilder, json: any) {
    }

    constructor() {
    }
}
SimMultiProcessingDeSer["__class"] = "dtps.SimMultiProcessingDeSer";
SimMultiProcessingDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { SimMultiProcessingBuilder } from 'dtps/SimMultiProcessingBuilder';


import { DtpsManager } from 'dtps/DtpsManager';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimTurntablePosition } from 'dtps/SimTurntablePosition';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

