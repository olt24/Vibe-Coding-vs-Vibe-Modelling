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

export class SimVacuumGripperDeSer implements JsonDeSer<SimVacuumGripper> {
    serializeItemGrabbed(obj: SimVacuumGripper, printer: JsonPrinter) {
        printer.member("itemGrabbed", obj.isItemGrabbed());
    }

    deserializeItemGrabbed(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["itemGrabbed"];
    }

    serializeName(obj: SimVacuumGripper, printer: JsonPrinter) {
        printer.member("name", obj.getName());
    }

    deserializeName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["name"];
    }

    serializeCurrentState(obj: SimVacuumGripper, printer: JsonPrinter) {
        printer.member("currentState", /* Enum.name */SimMachineState[obj.getCurrentState()]);
    }

    deserializeCurrentState(json: any): SimMachineState {
        return /* Enum.valueOf */<any>SimMachineState[/* getValue *//* getAsJsonString *//* getMember */json["currentState"]];
    }

    serializeRunning(obj: SimVacuumGripper, printer: JsonPrinter) {
        printer.member("running", obj.isRunning());
    }

    deserializeRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["running"];
    }

    serializeActionLog(obj: SimVacuumGripper, printer: JsonPrinter) {
        printer.member("actionLog", obj.getActionLog());
    }

    deserializeActionLog(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["actionLog"];
    }

    serializeConfig(obj: SimVacuumGripper, printer: JsonPrinter) {
        printer.member("config", obj.getConfigGem().getGemId());
    }

    async deserializeConfig(json: any): Promise<Gem<SimConfig>> {
        if (!/* hasMember */(json["config"] != undefined && json["config"] != null)){
            return <any>(new Gem<any>());
        }
        return await DtpsManager.createSimConfigGem(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["config"]);
    }

    serializeResult(obj: SimVacuumGripper, printer: JsonPrinter) {
        printer.member("result", obj.getResultGem().getGemId());
    }

    async deserializeResult(json: any): Promise<Gem<SimMachineResult>> {
        if (!/* hasMember */(json["result"] != undefined && json["result"] != null)){
            return <any>(new Gem<any>());
        }
        return await DtpsManager.createSimMachineResultGem(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["result"]);
    }

    public async serialize(obj: SimVacuumGripper): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SimVacuumGripper | null)> {
        const builder: SimVacuumGripperBuilder = DtpsManager.simVacuumGripperBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.itemGrabbed(this.deserializeItemGrabbed(json)).name(this.deserializeName(json)).currentState(this.deserializeCurrentState(json)).running(this.deserializeRunning(json)).actionLog(this.deserializeActionLog(json)).configGem((await this.deserializeConfig(json))).resultGem((await this.deserializeResult(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: SimVacuumGripper, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeItemGrabbed(obj, jsonPrinter);
        this.serializeName(obj, jsonPrinter);
        this.serializeCurrentState(obj, jsonPrinter);
        this.serializeRunning(obj, jsonPrinter);
        this.serializeActionLog(obj, jsonPrinter);
        this.serializeConfig(obj, jsonPrinter);
        this.serializeResult(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SimVacuumGripper | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SimVacuumGripper, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimVacuumGripperBuilder, json: any) {
    }

    constructor() {
    }
}
SimVacuumGripperDeSer["__class"] = "dtps.SimVacuumGripperDeSer";
SimVacuumGripperDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { SimVacuumGripperBuilder } from 'dtps/SimVacuumGripperBuilder';


import { DtpsManager } from 'dtps/DtpsManager';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

