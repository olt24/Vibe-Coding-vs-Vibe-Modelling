/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimulationRun } from 'ftdt/SimulationRun';

export class SimulationRunBuilder extends SimulationRun {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimulationRunBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimulationRunBuilder><unknown>this;
        this.gemId = gemId;
        this._results = FtdtManager.createSimulationRun_ResultsBuilder(gemId, <any>(new UMLPArrayList()));
    }

    public isBuildFinished(): boolean {
        return this.buildFinished;
    }

    public setBuildFinished(buildFinished: boolean) {
        this.buildFinished = buildFinished;
    }

    public isINTERNAL_deser_mode(): boolean {
        return this.INTERNAL_deser_mode;
    }

    public setINTERNAL_deser_mode(INTERNAL_deser_mode: boolean) {
        this.INTERNAL_deser_mode = INTERNAL_deser_mode;
    }

    public name(name: string): SimulationRunBuilder {
        this._name = name;
        return this.realBuilder;
    }

    checkNamePresent(): boolean {
        if (this._name == null){
            SimulationRunErrorCollector.reportNameInvalid(this);
        }
        return this._name != null;
    }

    public timeCreated(timeCreated: Date): SimulationRunBuilder {
        this._timeCreated = timeCreated;
        return this.realBuilder;
    }

    checkTimeCreatedPresent(): boolean {
        if (this._timeCreated == null){
            SimulationRunErrorCollector.reportTimeCreatedInvalid(this);
        }
        return this._timeCreated != null;
    }

    public timeEnded(timeEnded: (Date | null)): SimulationRunBuilder {
        this._timeEnded = timeEnded;
        return this.realBuilder;
    }

    checkTimeEndedPresent(): boolean {
        return true;
    }

    public duration(duration: number): SimulationRunBuilder {
        this._duration = duration;
        return this.realBuilder;
    }

    checkDurationPresent(): boolean {
        if (this._duration == null){
            SimulationRunErrorCollector.reportDurationInvalid(this);
        }
        return this._duration != null;
    }

    public vectorG(vectorG: number): SimulationRunBuilder {
        this._vectorG = vectorG;
        return this.realBuilder;
    }

    checkVectorGPresent(): boolean {
        if (this._vectorG == null){
            SimulationRunErrorCollector.reportVectorGInvalid(this);
        }
        return this._vectorG != null;
    }

    public vectorMSortingLine01(vectorMSortingLine01: number): SimulationRunBuilder {
        this._vectorMSortingLine01 = vectorMSortingLine01;
        return this.realBuilder;
    }

    checkVectorMSortingLine01Present(): boolean {
        if (this._vectorMSortingLine01 == null){
            SimulationRunErrorCollector.reportVectorMSortingLine01Invalid(this);
        }
        return this._vectorMSortingLine01 != null;
    }

    public vectorMVacuumGripper02(vectorMVacuumGripper02: number): SimulationRunBuilder {
        this._vectorMVacuumGripper02 = vectorMVacuumGripper02;
        return this.realBuilder;
    }

    checkVectorMVacuumGripper02Present(): boolean {
        if (this._vectorMVacuumGripper02 == null){
            SimulationRunErrorCollector.reportVectorMVacuumGripper02Invalid(this);
        }
        return this._vectorMVacuumGripper02 != null;
    }

    public vectorMConveyorBelt01(vectorMConveyorBelt01: number): SimulationRunBuilder {
        this._vectorMConveyorBelt01 = vectorMConveyorBelt01;
        return this.realBuilder;
    }

    checkVectorMConveyorBelt01Present(): boolean {
        if (this._vectorMConveyorBelt01 == null){
            SimulationRunErrorCollector.reportVectorMConveyorBelt01Invalid(this);
        }
        return this._vectorMConveyorBelt01 != null;
    }

    public vectorMVacuumGripper01(vectorMVacuumGripper01: number): SimulationRunBuilder {
        this._vectorMVacuumGripper01 = vectorMVacuumGripper01;
        return this.realBuilder;
    }

    checkVectorMVacuumGripper01Present(): boolean {
        if (this._vectorMVacuumGripper01 == null){
            SimulationRunErrorCollector.reportVectorMVacuumGripper01Invalid(this);
        }
        return this._vectorMVacuumGripper01 != null;
    }

    public vectorMMultiProcessing01(vectorMMultiProcessing01: number): SimulationRunBuilder {
        this._vectorMMultiProcessing01 = vectorMMultiProcessing01;
        return this.realBuilder;
    }

    checkVectorMMultiProcessing01Present(): boolean {
        if (this._vectorMMultiProcessing01 == null){
            SimulationRunErrorCollector.reportVectorMMultiProcessing01Invalid(this);
        }
        return this._vectorMMultiProcessing01 != null;
    }

    public vectorMHighBay01(vectorMHighBay01: number): SimulationRunBuilder {
        this._vectorMHighBay01 = vectorMHighBay01;
        return this.realBuilder;
    }

    checkVectorMHighBay01Present(): boolean {
        if (this._vectorMHighBay01 == null){
            SimulationRunErrorCollector.reportVectorMHighBay01Invalid(this);
        }
        return this._vectorMHighBay01 != null;
    }

    public expectedPackages(expectedPackages: number): SimulationRunBuilder {
        this._expectedPackages = expectedPackages;
        return this.realBuilder;
    }

    checkExpectedPackagesPresent(): boolean {
        if (this._expectedPackages == null){
            SimulationRunErrorCollector.reportExpectedPackagesInvalid(this);
        }
        return this._expectedPackages != null;
    }

    public generatedPackages(generatedPackages: number): SimulationRunBuilder {
        this._generatedPackages = generatedPackages;
        return this.realBuilder;
    }

    checkGeneratedPackagesPresent(): boolean {
        if (this._generatedPackages == null){
            SimulationRunErrorCollector.reportGeneratedPackagesInvalid(this);
        }
        return this._generatedPackages != null;
    }

    public estimatedThroughput(estimatedThroughput: number): SimulationRunBuilder {
        this._estimatedThroughput = estimatedThroughput;
        return this.realBuilder;
    }

    checkEstimatedThroughputPresent(): boolean {
        if (this._estimatedThroughput == null){
            SimulationRunErrorCollector.reportEstimatedThroughputInvalid(this);
        }
        return this._estimatedThroughput != null;
    }

    public realThroughput(realThroughput: number): SimulationRunBuilder {
        this._realThroughput = realThroughput;
        return this.realBuilder;
    }

    checkRealThroughputPresent(): boolean {
        if (this._realThroughput == null){
            SimulationRunErrorCollector.reportRealThroughputInvalid(this);
        }
        return this._realThroughput != null;
    }

    public estimatedTimePerPackage(estimatedTimePerPackage: number): SimulationRunBuilder {
        this._estimatedTimePerPackage = estimatedTimePerPackage;
        return this.realBuilder;
    }

    checkEstimatedTimePerPackagePresent(): boolean {
        if (this._estimatedTimePerPackage == null){
            SimulationRunErrorCollector.reportEstimatedTimePerPackageInvalid(this);
        }
        return this._estimatedTimePerPackage != null;
    }

    public realTimePerPackage(realTimePerPackage: number): SimulationRunBuilder {
        this._realTimePerPackage = realTimePerPackage;
        return this.realBuilder;
    }

    checkRealTimePerPackagePresent(): boolean {
        if (this._realTimePerPackage == null){
            SimulationRunErrorCollector.reportRealTimePerPackageInvalid(this);
        }
        return this._realTimePerPackage != null;
    }

    public packagesPerHour(packagesPerHour: IUMLPList<number>): SimulationRunBuilder {
        this._packagesPerHour = <any>(new UMLPArrayList(packagesPerHour));
        return this.realBuilder;
    }

    checkPackagesPerHourPresent(): boolean {
        return true;
    }

    public totalEnergy(totalEnergy: number): SimulationRunBuilder {
        this._totalEnergy = totalEnergy;
        return this.realBuilder;
    }

    checkTotalEnergyPresent(): boolean {
        if (this._totalEnergy == null){
            SimulationRunErrorCollector.reportTotalEnergyInvalid(this);
        }
        return this._totalEnergy != null;
    }

    public energySeries(energySeries: IUMLPList<number>): SimulationRunBuilder {
        this._energySeries = <any>(new UMLPArrayList(energySeries));
        return this.realBuilder;
    }

    checkEnergySeriesPresent(): boolean {
        return true;
    }

    public energySeriesMinutes(energySeriesMinutes: IUMLPList<number>): SimulationRunBuilder {
        this._energySeriesMinutes = <any>(new UMLPArrayList(energySeriesMinutes));
        return this.realBuilder;
    }

    checkEnergySeriesMinutesPresent(): boolean {
        return true;
    }

    public running(running: boolean): SimulationRunBuilder {
        this._running = running;
        return this.realBuilder;
    }

    checkRunningPresent(): boolean {
        if (this._running == null){
            SimulationRunErrorCollector.reportRunningInvalid(this);
        }
        return this._running != null;
    }

    checkParamsPresent(): boolean {
        const invalid: boolean = this._params == null || this._params.getGemId() === -1;
        if (invalid){
            SimulationRunErrorCollector.reportParamsInvalid(this);
        }
        return !invalid;
    }

    public params(params: SimulationParameters): SimulationRunBuilder {
        this._params = <any>(new Gem<SimulationParameters>(params));
        return this.realBuilder;
    }

    public paramsGem(params: Gem<SimulationParameters>): SimulationRunBuilder {
        this._params = params;
        return this.realBuilder;
    }

    checkResultsPresent(): boolean {
        const invalid: boolean = this._results == null || this._results.isEmpty();
        return true;
    }

    public async resultsAdd(o: MachineResult): Promise<SimulationRunBuilder> {
        await this._results.add(o);
        return this.realBuilder;
    }

    public async resultsGemListIds(ids: IUMLPList<number>): Promise<SimulationRunBuilder> {
        await this._results._internal_add(this._results.size(), ids);
        return this.realBuilder;
    }

    public async results(o: Array<MachineResult>): Promise<SimulationRunBuilder> {
        this._results.clear();
        await this._results.addAll(o);
        return this.realBuilder;
    }

    public async build(): Promise<(SimulationRun | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            {
                const needsBuild: boolean = this._params.getLoadingState() === LoadingState.LOADED && !(await this._params.get()).isBuildFinished();
                if (needsBuild){
                    const buildFailed: boolean = ((await (await this._params.get()).build()) == null);
                    if (buildFailed){
                        SimulationRunErrorCollector.reportParamsInvalid(this);
                        return null;
                    }
                }
            };
            await this._results.build();
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addSimulationRun(this);
            }
            this.simulationRunObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkNamePresent() && this.checkName()), (this.checkTimeCreatedPresent() && this.checkTimeCreated())), (this.checkTimeEndedPresent() && this.checkTimeEnded())), (this.checkDurationPresent() && this.checkDuration())), (this.checkVectorGPresent() && this.checkVectorG())), (this.checkVectorMSortingLine01Present() && this.checkVectorMSortingLine01())), (this.checkVectorMVacuumGripper02Present() && this.checkVectorMVacuumGripper02())), (this.checkVectorMConveyorBelt01Present() && this.checkVectorMConveyorBelt01())), (this.checkVectorMVacuumGripper01Present() && this.checkVectorMVacuumGripper01())), (this.checkVectorMMultiProcessing01Present() && this.checkVectorMMultiProcessing01())), (this.checkVectorMHighBay01Present() && this.checkVectorMHighBay01())), (this.checkExpectedPackagesPresent() && this.checkExpectedPackages())), (this.checkGeneratedPackagesPresent() && this.checkGeneratedPackages())), (this.checkEstimatedThroughputPresent() && this.checkEstimatedThroughput())), (this.checkRealThroughputPresent() && this.checkRealThroughput())), (this.checkEstimatedTimePerPackagePresent() && this.checkEstimatedTimePerPackage())), (this.checkRealTimePerPackagePresent() && this.checkRealTimePerPackage())), (this.checkPackagesPerHourPresent() && this.checkPackagesPerHour())), (this.checkTotalEnergyPresent() && this.checkTotalEnergy())), (this.checkEnergySeriesPresent() && this.checkEnergySeries())), (this.checkEnergySeriesMinutesPresent() && this.checkEnergySeriesMinutes())), (this.checkRunningPresent() && this.checkRunning())), (this.checkParamsPresent() && this.checkParams())), (this.checkResultsPresent() && this.checkResults())), (this.checkResultsPresent() && this.checkResults()));
    }
    public  __className: string = "SimulationRun";
}
SimulationRunBuilder["__class"] = "ftdt.SimulationRunBuilder";
SimulationRunBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimulationRunErrorCollector } from 'ftdt/SimulationRunErrorCollector';


import { FtdtManager } from 'ftdt/FtdtManager';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { MachineResult } from 'ftdt/MachineResult';

