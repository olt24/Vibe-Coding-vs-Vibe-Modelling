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

export class SimulatedTwinDeSer implements JsonDeSer<SimulatedTwin> {
    serializeMachineName(obj: SimulatedTwin, printer: JsonPrinter) {
        printer.member("machineName", obj.getMachineName());
    }

    deserializeMachineName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineName"];
    }

    serializeState(obj: SimulatedTwin, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */MachineState[obj.getState()]);
    }

    deserializeState(json: any): MachineState {
        return /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    serializeStateName(obj: SimulatedTwin, printer: JsonPrinter) {
        printer.member("stateName", obj.getStateName());
    }

    deserializeStateName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["stateName"];
    }

    serializeHeatLevel(obj: SimulatedTwin, printer: JsonPrinter) {
        printer.member("heatLevel", obj.getHeatLevel());
    }

    deserializeHeatLevel(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["heatLevel"];
    }

    serializeOverloadPercent(obj: SimulatedTwin, printer: JsonPrinter) {
        printer.member("overloadPercent", obj.getOverloadPercent());
    }

    deserializeOverloadPercent(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["overloadPercent"];
    }

    serializeOverheatingCounter(obj: SimulatedTwin, printer: JsonPrinter) {
        printer.member("overheatingCounter", obj.getOverheatingCounter());
    }

    deserializeOverheatingCounter(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["overheatingCounter"];
    }

    public async serialize(obj: SimulatedTwin): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SimulatedTwin | null)> {
        const builder: SimulatedTwinBuilder = FtdtManager.simulatedTwinBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.machineName(this.deserializeMachineName(json)).state(this.deserializeState(json)).stateName(this.deserializeStateName(json)).heatLevel(this.deserializeHeatLevel(json)).overloadPercent(this.deserializeOverloadPercent(json)).overheatingCounter(this.deserializeOverheatingCounter(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: SimulatedTwin, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeMachineName(obj, jsonPrinter);
        this.serializeState(obj, jsonPrinter);
        this.serializeStateName(obj, jsonPrinter);
        this.serializeHeatLevel(obj, jsonPrinter);
        this.serializeOverloadPercent(obj, jsonPrinter);
        this.serializeOverheatingCounter(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SimulatedTwin | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SimulatedTwin, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimulatedTwinBuilder, json: any) {
    }

    constructor() {
    }
}
SimulatedTwinDeSer["__class"] = "ftdt.SimulatedTwinDeSer";
SimulatedTwinDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SimulatedTwinBuilder } from 'ftdt/SimulatedTwinBuilder';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { MachineState } from 'ftdt/MachineState';

