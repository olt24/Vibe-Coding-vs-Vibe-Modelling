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

export class SimulationServiceDeSer implements JsonDeSer<SimulationService> {
    serializeRunActive(obj: SimulationService, printer: JsonPrinter) {
        printer.member("runActive", obj.isRunActive());
    }

    deserializeRunActive(json: any): boolean {
        return /* getValue *//* getAsJsonBoolean *//* getMember */json["runActive"];
    }

    serializeActiveRunId(obj: SimulationService, printer: JsonPrinter) {
        printer.member("activeRunId", obj.getActiveRunId());
    }

    deserializeActiveRunId(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["activeRunId"];
    }

    serializeStatusMessage(obj: SimulationService, printer: JsonPrinter) {
        printer.member("statusMessage", obj.getStatusMessage());
    }

    deserializeStatusMessage(json: any): string {
        return /* getValue *//* getAsJsonString *//* getMember */json["statusMessage"];
    }

    serializeElapsedSimSeconds(obj: SimulationService, printer: JsonPrinter) {
        printer.member("elapsedSimSeconds", obj.getElapsedSimSeconds());
    }

    deserializeElapsedSimSeconds(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["elapsedSimSeconds"];
    }

    serializeTotalSimSeconds(obj: SimulationService, printer: JsonPrinter) {
        printer.member("totalSimSeconds", obj.getTotalSimSeconds());
    }

    deserializeTotalSimSeconds(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["totalSimSeconds"];
    }

    serializeExpectedPackages(obj: SimulationService, printer: JsonPrinter) {
        printer.member("expectedPackages", obj.getExpectedPackages());
    }

    deserializeExpectedPackages(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["expectedPackages"];
    }

    serializeGeneratedPackages(obj: SimulationService, printer: JsonPrinter) {
        printer.member("generatedPackages", obj.getGeneratedPackages());
    }

    deserializeGeneratedPackages(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["generatedPackages"];
    }

    serializeCompletedPackages(obj: SimulationService, printer: JsonPrinter) {
        printer.member("completedPackages", obj.getCompletedPackages());
    }

    deserializeCompletedPackages(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["completedPackages"];
    }

    serializeOverheatingEvents(obj: SimulationService, printer: JsonPrinter) {
        printer.member("overheatingEvents", obj.getOverheatingEvents());
    }

    deserializeOverheatingEvents(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["overheatingEvents"];
    }

    serializePackagesRed(obj: SimulationService, printer: JsonPrinter) {
        printer.member("packagesRed", obj.getPackagesRed());
    }

    deserializePackagesRed(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["packagesRed"];
    }

    serializePackagesBlue(obj: SimulationService, printer: JsonPrinter) {
        printer.member("packagesBlue", obj.getPackagesBlue());
    }

    deserializePackagesBlue(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["packagesBlue"];
    }

    serializePackagesWhite(obj: SimulationService, printer: JsonPrinter) {
        printer.member("packagesWhite", obj.getPackagesWhite());
    }

    deserializePackagesWhite(json: any): number {
        return /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */json["packagesWhite"];
    }

    serializeAverageLeadTimeSeconds(obj: SimulationService, printer: JsonPrinter) {
        printer.member("averageLeadTimeSeconds", obj.getAverageLeadTimeSeconds());
    }

    deserializeAverageLeadTimeSeconds(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["averageLeadTimeSeconds"];
    }

    serializeRealThroughput(obj: SimulationService, printer: JsonPrinter) {
        printer.member("realThroughput", obj.getRealThroughput());
    }

    deserializeRealThroughput(json: any): number {
        return /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */json["realThroughput"];
    }

    serializeLastEndedRunId(obj: SimulationService, printer: JsonPrinter) {
        printer.member("lastEndedRunId", obj.getLastEndedRunId());
    }

    deserializeLastEndedRunId(json: any): number {
        return /* getNumberAsLong *//* getAsJsonNumber *//* getMember */json["lastEndedRunId"];
    }

    public async serialize(obj: SimulationService): Promise<string> {
        const jsonPrinter: JsonPrinter = new JsonPrinter(true);
        jsonPrinter.beginObject();
        this.buildJson(obj, jsonPrinter);
        jsonPrinter.endObject();
        return jsonPrinter.toString();
    }

    public async deserialize(json: any): Promise<(SimulationService | null)> {
        const builder: SimulationServiceBuilder = FtdtManager.simulationServiceBuilderFromId(/* getLongMember */json["gemId"]);
        builder.setINTERNAL_deser_mode(true);
        builder.runActive(this.deserializeRunActive(json)).activeRunId(this.deserializeActiveRunId(json)).statusMessage(this.deserializeStatusMessage(json)).elapsedSimSeconds(this.deserializeElapsedSimSeconds(json)).totalSimSeconds(this.deserializeTotalSimSeconds(json)).expectedPackages(this.deserializeExpectedPackages(json)).generatedPackages(this.deserializeGeneratedPackages(json)).completedPackages(this.deserializeCompletedPackages(json)).overheatingEvents(this.deserializeOverheatingEvents(json)).packagesRed(this.deserializePackagesRed(json)).packagesBlue(this.deserializePackagesBlue(json)).packagesWhite(this.deserializePackagesWhite(json)).averageLeadTimeSeconds(this.deserializeAverageLeadTimeSeconds(json)).realThroughput(this.deserializeRealThroughput(json)).lastEndedRunId(this.deserializeLastEndedRunId(json));
        this.deserialize_Addons(builder, json);
        return await builder.build();
    }

    public buildJson(obj: SimulationService, jsonPrinter: JsonPrinter) {
        jsonPrinter.member("gemId", obj.getGemId());
        this.serializeRunActive(obj, jsonPrinter);
        this.serializeActiveRunId(obj, jsonPrinter);
        this.serializeStatusMessage(obj, jsonPrinter);
        this.serializeElapsedSimSeconds(obj, jsonPrinter);
        this.serializeTotalSimSeconds(obj, jsonPrinter);
        this.serializeExpectedPackages(obj, jsonPrinter);
        this.serializeGeneratedPackages(obj, jsonPrinter);
        this.serializeCompletedPackages(obj, jsonPrinter);
        this.serializeOverheatingEvents(obj, jsonPrinter);
        this.serializePackagesRed(obj, jsonPrinter);
        this.serializePackagesBlue(obj, jsonPrinter);
        this.serializePackagesWhite(obj, jsonPrinter);
        this.serializeAverageLeadTimeSeconds(obj, jsonPrinter);
        this.serializeRealThroughput(obj, jsonPrinter);
        this.serializeLastEndedRunId(obj, jsonPrinter);
        this.serialize_Addons(obj, jsonPrinter);
    }

    public async fromJson(jsonElement: any): Promise<(SimulationService | null)> {
        return await this.deserialize(/* getAsJsonObject */jsonElement);
    }

    serialize_Addons(obj: SimulationService, jsonPrinter: JsonPrinter) {
    }

    deserialize_Addons(builder: SimulationServiceBuilder, json: any) {
    }

    constructor() {
    }
}
SimulationServiceDeSer["__class"] = "ftdt.SimulationServiceDeSer";
SimulationServiceDeSer["__interfaces"] = ["umlp.backendrte.command.JsonDeSer","umlp.backendrte.command.DeSer"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SimulationServiceBuilder } from 'ftdt/SimulationServiceBuilder';


import { SimulationService } from 'ftdt/SimulationService';

