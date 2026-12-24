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

export class SimulationRunDeSer implements JsonDeSer<SimulationRun> {
    serializeName(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("name", obj.getName());
    }

    deserializeName(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["name"];
    }

    async serializeTimeCreated(obj: SimulationRun, printer: JsonPrinter) {
        printer.memberJson("timeCreated", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(obj.getTimeCreated(), "java.time.LocalDateTime"))));
    }

    async deserializeTimeCreated(json: any): Promise<Date> {
        const value: any = /* getMember */json["timeCreated"];
        return ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime")) : null);
    }

    async serializeTimeEnded(obj: SimulationRun, printer: JsonPrinter) {
        if ((obj.getTimeEnded() != null)){
            printer.memberJson("timeEnded", ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await FtdtBaseClassObjectMapper.serialize(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(obj.getTimeEnded()), "java.time.LocalDateTime"))));
        }
    }

    async deserializeTimeEnded(json: any): Promise<(Date | null)> {
        if (/* hasMember */(json["timeEnded"] != undefined && json["timeEnded"] != null)){
            const value: any = /* getMember */json["timeEnded"];
            return (((v) => { if (v == null) throw new Error('NullPointerException'); return v; })((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime"))) != null ? ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof value == "string") ? '\"' + /* getValue *//* getAsJsonString */value + '\"' : /* toString */value, "java.time.LocalDateTime"))) : null);
        } else {
            return null;
        }
    }

    serializeDuration(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("duration", obj.getDuration());
    }

    deserializeDuration(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["duration"];
    }

    serializeVectorG(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("vectorG", obj.getVectorG());
    }

    deserializeVectorG(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["vectorG"];
    }

    serializeVectorMSortingLine01(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("vectorMSortingLine01", obj.getVectorMSortingLine01());
    }

    deserializeVectorMSortingLine01(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["vectorMSortingLine01"];
    }

    serializeVectorMVacuumGripper02(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("vectorMVacuumGripper02", obj.getVectorMVacuumGripper02());
    }

    deserializeVectorMVacuumGripper02(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["vectorMVacuumGripper02"];
    }

    serializeVectorMConveyorBelt01(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("vectorMConveyorBelt01", obj.getVectorMConveyorBelt01());
    }

    deserializeVectorMConveyorBelt01(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["vectorMConveyorBelt01"];
    }

    serializeVectorMVacuumGripper01(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("vectorMVacuumGripper01", obj.getVectorMVacuumGripper01());
    }

    deserializeVectorMVacuumGripper01(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["vectorMVacuumGripper01"];
    }

    serializeVectorMMultiProcessing01(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("vectorMMultiProcessing01", obj.getVectorMMultiProcessing01());
    }

    deserializeVectorMMultiProcessing01(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["vectorMMultiProcessing01"];
    }

    serializeVectorMHighBay01(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("vectorMHighBay01", obj.getVectorMHighBay01());
    }

    deserializeVectorMHighBay01(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["vectorMHighBay01"];
    }

    serializeExpectedPackages(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("expectedPackages", obj.getExpectedPackages());
    }

    deserializeExpectedPackages(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["expectedPackages"];
    }

    serializeGeneratedPackages(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("generatedPackages", obj.getGeneratedPackages());
    }

    deserializeGeneratedPackages(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["generatedPackages"];
    }

    serializeEstimatedThroughput(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("estimatedThroughput", obj.getEstimatedThroughput());
    }

    deserializeEstimatedThroughput(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["estimatedThroughput"];
    }

    serializeRealThroughput(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("realThroughput", obj.getRealThroughput());
    }

    deserializeRealThroughput(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["realThroughput"];
    }

    serializeEstimatedTimePerPackage(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("estimatedTimePerPackage", obj.getEstimatedTimePerPackage());
    }

    deserializeEstimatedTimePerPackage(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["estimatedTimePerPackage"];
    }

    serializeRealTimePerPackage(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("realTimePerPackage", obj.getRealTimePerPackage());
    }

    deserializeRealTimePerPackage(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["realTimePerPackage"];
    }

    async serializePackagesPerHour(obj: SimulationRun, printer: JsonPrinter) {
        printer.beginArray("packagesPerHour");
        for await(let e of (await obj.getPackagesPerHourList())) {
                        {
                printer.value(e);
            }
        }
        printer.endArray();
    }

    async deserializePackagesPerHour(json: any): Promise<IUMLPList<number>> {
        const result: IUMLPList<number> = <any>(new UMLPArrayList());
        if (!/* hasMember */(json["packagesPerHour"] != undefined && json["packagesPerHour"] != null)){
            return result;
        }
        for await(let e of (await /* getArrayMember */json["packagesPerHour"])) {
                        {
                await result.add(/* getNumberAsInteger *//* getAsJsonNumber */e);
            }
        }
        return result;
    }

    serializeTotalEnergy(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("totalEnergy", obj.getTotalEnergy());
    }

    deserializeTotalEnergy(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["totalEnergy"];
    }

    async serializeEnergySeries(obj: SimulationRun, printer: JsonPrinter) {
        printer.beginArray("energySeries");
        for await(let e of (await obj.getEnergySeriesList())) {
                        {
                printer.value(e);
            }
        }
        printer.endArray();
    }

    async deserializeEnergySeries(json: any): Promise<IUMLPList<number>> {
        const result: IUMLPList<number> = <any>(new UMLPArrayList());
        if (!/* hasMember */(json["energySeries"] != undefined && json["energySeries"] != null)){
            return result;
        }
        for await(let e of (await /* getArrayMember */json["energySeries"])) {
                        {
                await result.add(/* getNumberAsDouble *//* getAsJsonNumber */e);
            }
        }
        return result;
    }

    async serializeEnergySeriesMinutes(obj: SimulationRun, printer: JsonPrinter) {
        printer.beginArray("energySeriesMinutes");
        for await(let e of (await obj.getEnergySeriesMinutesList())) {
                        {
                printer.value(e);
            }
        }
        printer.endArray();
    }

    async deserializeEnergySeriesMinutes(json: any): Promise<IUMLPList<number>> {
        const result: IUMLPList<number> = <any>(new UMLPArrayList());
        if (!/* hasMember */(json["energySeriesMinutes"] != undefined && json["energySeriesMinutes"] != null)){
            return result;
        }
        for await(let e of (await /* getArrayMember */json["energySeriesMinutes"])) {
                        {
                await result.add(/* getNumberAsDouble *//* getAsJsonNumber */e);
            }
        }
        return result;
    }

    serializeRunning(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("running", obj.isRunning());
    }

    deserializeRunning(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["running"];
    }

    serializeParams(obj: SimulationRun, printer: JsonPrinter) {
        printer.member("params", obj.getParamsGem().getGemId());
    }

    async deserializeParams(json: any): Promise<Gem<SimulationParameters>> {
        if (!/* hasMember */(json["params"] != undefined && json["params"] != null)){
            return <any>(new Gem<any>());
        }
        return await FtdtManager.createSimulationParametersGem(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["params"]);
    }

    async serializeResults(obj: SimulationRun, printer: JsonPrinter) {
        printer.beginArray("results");
        for await(let gemId of (await await obj._internal_getResultsGemList().getIDs())) {
                        {
                printer.value(gemId);
            }
        }
        printer.endArray();
    }

    async deserializeResults(json: any): Promise<IUMLPList<number>> {
        const res: IUMLPList<number> = <any>(new UMLPArrayList());
        if (!/* hasMember */(json["results"] != undefined && json["results"] != null)){
            return res;
        }
        for await(let e of (await /* getValues *//* getAsJsonArray *//* getMember */json["results"])) {
                        {
                await res.add(/* getNumberAsLong *//* getAsJsonNumber */e);
            }
        }
        return res;
    }

    public async serialize(obj: SimulationRun): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        await this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SimulationRun | null)> {
        const builder: SimulationRunBuilder = FtdtManager.simulationRunBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        await builder.name(this.deserializeName(json)).timeCreated((await this.deserializeTimeCreated(json))).timeEnded((await this.deserializeTimeEnded(json))).duration(this.deserializeDuration(json)).vectorG(this.deserializeVectorG(json)).vectorMSortingLine01(this.deserializeVectorMSortingLine01(json)).vectorMVacuumGripper02(this.deserializeVectorMVacuumGripper02(json)).vectorMConveyorBelt01(this.deserializeVectorMConveyorBelt01(json)).vectorMVacuumGripper01(this.deserializeVectorMVacuumGripper01(json)).vectorMMultiProcessing01(this.deserializeVectorMMultiProcessing01(json)).vectorMHighBay01(this.deserializeVectorMHighBay01(json)).expectedPackages(this.deserializeExpectedPackages(json)).generatedPackages(this.deserializeGeneratedPackages(json)).estimatedThroughput(this.deserializeEstimatedThroughput(json)).realThroughput(this.deserializeRealThroughput(json)).estimatedTimePerPackage(this.deserializeEstimatedTimePerPackage(json)).realTimePerPackage(this.deserializeRealTimePerPackage(json)).packagesPerHour((await this.deserializePackagesPerHour(json))).totalEnergy(this.deserializeTotalEnergy(json)).energySeries((await this.deserializeEnergySeries(json))).energySeriesMinutes((await this.deserializeEnergySeriesMinutes(json))).running(this.deserializeRunning(json)).paramsGem((await this.deserializeParams(json))).resultsGemListIds((await this.deserializeResults(json)));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public async buildJson(obj: SimulationRun, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeName(obj, jsonPrinter);
        await this.serializeTimeCreated(obj, jsonPrinter);
        await this.serializeTimeEnded(obj, jsonPrinter);
        this.serializeDuration(obj, jsonPrinter);
        this.serializeVectorG(obj, jsonPrinter);
        this.serializeVectorMSortingLine01(obj, jsonPrinter);
        this.serializeVectorMVacuumGripper02(obj, jsonPrinter);
        this.serializeVectorMConveyorBelt01(obj, jsonPrinter);
        this.serializeVectorMVacuumGripper01(obj, jsonPrinter);
        this.serializeVectorMMultiProcessing01(obj, jsonPrinter);
        this.serializeVectorMHighBay01(obj, jsonPrinter);
        this.serializeExpectedPackages(obj, jsonPrinter);
        this.serializeGeneratedPackages(obj, jsonPrinter);
        this.serializeEstimatedThroughput(obj, jsonPrinter);
        this.serializeRealThroughput(obj, jsonPrinter);
        this.serializeEstimatedTimePerPackage(obj, jsonPrinter);
        this.serializeRealTimePerPackage(obj, jsonPrinter);
        await this.serializePackagesPerHour(obj, jsonPrinter);
        this.serializeTotalEnergy(obj, jsonPrinter);
        await this.serializeEnergySeries(obj, jsonPrinter);
        await this.serializeEnergySeriesMinutes(obj, jsonPrinter);
        this.serializeRunning(obj, jsonPrinter);
        this.serializeParams(obj, jsonPrinter);
        await this.serializeResults(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SimulationRun | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SimulationRun, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimulationRunBuilder, json: any) {
    }

    constructor() {
    }
}
SimulationRunDeSer["__class"] = "ftdt.SimulationRunDeSer";
SimulationRunDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { SimulationRunBuilder } from 'ftdt/SimulationRunBuilder';


import { FtdtManager } from 'ftdt/FtdtManager';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';


import { SimulationRun } from 'ftdt/SimulationRun';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { MachineResult } from 'ftdt/MachineResult';

