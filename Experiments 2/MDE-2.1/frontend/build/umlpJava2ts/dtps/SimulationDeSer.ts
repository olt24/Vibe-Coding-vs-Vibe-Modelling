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

export class SimulationDeSer implements JsonDeSer<Simulation> {
    serializeSimulationId(obj: Simulation, printer: JsonPrinter) {
        printer.member("simulationId", obj.getSimulationId());
    }

    deserializeSimulationId(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["simulationId"];
    }

    serializeName(obj: Simulation, printer: JsonPrinter) {
        printer.member("name", obj.getName());
    }

    deserializeName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["name"];
    }

    serializeState(obj: Simulation, printer: JsonPrinter) {
        printer.member("state", /* Enum.name */SimulationState[obj.getState()]);
    }

    deserializeState(json: any): SimulationState {
        return /* Enum.valueOf */<any>SimulationState[/* getValue *//* getAsJsonString *//* getMember */json["state"]];
    }

    serializeFailureReason(obj: Simulation, printer: JsonPrinter) {
        printer.member("failureReason", obj.getFailureReason());
    }

    deserializeFailureReason(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["failureReason"];
    }

    serializeFullSimulation(obj: Simulation, printer: JsonPrinter) {
        printer.member("fullSimulation", obj.isFullSimulation());
    }

    deserializeFullSimulation(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["fullSimulation"];
    }

    serializeMachineKeys(obj: Simulation, printer: JsonPrinter) {
        printer.member("machineKeys", obj.getMachineKeys());
    }

    deserializeMachineKeys(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["machineKeys"];
    }

    serializeStartTime(obj: Simulation, printer: JsonPrinter) {
        printer.member("startTime", obj.getStartTime());
    }

    deserializeStartTime(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["startTime"];
    }

    serializeDuration(obj: Simulation, printer: JsonPrinter) {
        printer.member("duration", obj.getDuration());
    }

    deserializeDuration(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["duration"];
    }

    serializeTotalConsumption(obj: Simulation, printer: JsonPrinter) {
        printer.member("totalConsumption", obj.getTotalConsumption());
    }

    deserializeTotalConsumption(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["totalConsumption"];
    }

    serializeAvgConsumption(obj: Simulation, printer: JsonPrinter) {
        printer.member("avgConsumption", obj.getAvgConsumption());
    }

    deserializeAvgConsumption(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["avgConsumption"];
    }

    serializeCountMachines(obj: Simulation, printer: JsonPrinter) {
        printer.member("countMachines", obj.getCountMachines());
    }

    deserializeCountMachines(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["countMachines"];
    }

    serializeConfig(obj: Simulation, printer: JsonPrinter) {
        printer.member("config", obj.getConfigGem().getGemId());
    }

    async deserializeConfig(json: any): Promise<Gem<SimConfig>> {
        if (!/* hasMember */(json["config"] != undefined && json["config"] != null)){
            return <any>(new Gem<any>());
        }
        return await DtpsManager.createSimConfigGem(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["config"]);
    }

    async serializeSlots(obj: Simulation, printer: JsonPrinter) {
        printer.beginArray("slots");
        for await(let gemId of (await await obj._internal_getSlotsGemList().getIDs())) {
                        {
                printer.value(gemId);
            }
        }
        printer.endArray();
    }

    async deserializeSlots(json: any): Promise<IUMLPList<number>> {
        const res: IUMLPList<number> = <any>(new UMLPArrayList());
        if (!/* hasMember */(json["slots"] != undefined && json["slots"] != null)){
            return res;
        }
        for await(let e of (await /* getValues *//* getAsJsonArray *//* getMember */json["slots"])) {
                        {
                await res.add(/* getNumberAsLong *//* getAsJsonNumber */e);
            }
        }
        return res;
    }

    public async serialize(obj: Simulation): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(Simulation | null)> {
        const builder: SimulationBuilder = DtpsManager.simulationBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        await builder.simulationId(this.deserializeSimulationId(json)).name(this.deserializeName(json)).state(this.deserializeState(json)).failureReason(this.deserializeFailureReason(json)).fullSimulation(this.deserializeFullSimulation(json)).machineKeys(this.deserializeMachineKeys(json)).startTime(this.deserializeStartTime(json)).duration(this.deserializeDuration(json)).totalConsumption(this.deserializeTotalConsumption(json)).avgConsumption(this.deserializeAvgConsumption(json)).countMachines(this.deserializeCountMachines(json)).configGem((await this.deserializeConfig(json))).slotsGemListIds((await this.deserializeSlots(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: Simulation, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeSimulationId(obj, jsonPrinter);
        this.serializeName(obj, jsonPrinter);
        this.serializeState(obj, jsonPrinter);
        this.serializeFailureReason(obj, jsonPrinter);
        this.serializeFullSimulation(obj, jsonPrinter);
        this.serializeMachineKeys(obj, jsonPrinter);
        this.serializeStartTime(obj, jsonPrinter);
        this.serializeDuration(obj, jsonPrinter);
        this.serializeTotalConsumption(obj, jsonPrinter);
        this.serializeAvgConsumption(obj, jsonPrinter);
        this.serializeCountMachines(obj, jsonPrinter);
        this.serializeConfig(obj, jsonPrinter);
        await this.serializeSlots(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(Simulation | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: Simulation, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimulationBuilder, json: any) {
    }

    constructor() {
    }
}
SimulationDeSer["__class"] = "dtps.SimulationDeSer";
SimulationDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { SimulationBuilder } from 'dtps/SimulationBuilder';


import { DtpsManager } from 'dtps/DtpsManager';


import { Simulation } from 'dtps/Simulation';


import { SimulationState } from 'dtps/SimulationState';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

