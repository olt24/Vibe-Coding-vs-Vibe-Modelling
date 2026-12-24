/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimMachineResult } from 'dtps/SimMachineResult';

export class SimMachineResultBuilder extends SimMachineResult {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimMachineResultBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimMachineResultBuilder><unknown>this;
        this.gemId = gemId;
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

    public simMachineResultId(simMachineResultId: string): SimMachineResultBuilder {
        this._simMachineResultId = simMachineResultId;
        return this.realBuilder;
    }

    checkSimMachineResultIdPresent(): boolean {
        if (this._simMachineResultId == null){
            SimMachineResultErrorCollector.reportSimMachineResultIdInvalid(this);
        }
        return this._simMachineResultId != null;
    }

    public machineName(machineName: string): SimMachineResultBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            SimMachineResultErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public processedPackagesCount(processedPackagesCount: number): SimMachineResultBuilder {
        this._processedPackagesCount = processedPackagesCount;
        return this.realBuilder;
    }

    checkProcessedPackagesCountPresent(): boolean {
        if (this._processedPackagesCount == null){
            SimMachineResultErrorCollector.reportProcessedPackagesCountInvalid(this);
        }
        return this._processedPackagesCount != null;
    }

    public errorCount(errorCount: number): SimMachineResultBuilder {
        this._errorCount = errorCount;
        return this.realBuilder;
    }

    checkErrorCountPresent(): boolean {
        if (this._errorCount == null){
            SimMachineResultErrorCollector.reportErrorCountInvalid(this);
        }
        return this._errorCount != null;
    }

    public downtimeMs(downtimeMs: number): SimMachineResultBuilder {
        this._downtimeMs = downtimeMs;
        return this.realBuilder;
    }

    checkDowntimeMsPresent(): boolean {
        if (this._downtimeMs == null){
            SimMachineResultErrorCollector.reportDowntimeMsInvalid(this);
        }
        return this._downtimeMs != null;
    }

    public simulatedDurationMs(simulatedDurationMs: number): SimMachineResultBuilder {
        this._simulatedDurationMs = simulatedDurationMs;
        return this.realBuilder;
    }

    checkSimulatedDurationMsPresent(): boolean {
        if (this._simulatedDurationMs == null){
            SimMachineResultErrorCollector.reportSimulatedDurationMsInvalid(this);
        }
        return this._simulatedDurationMs != null;
    }

    public realDurationMs(realDurationMs: number): SimMachineResultBuilder {
        this._realDurationMs = realDurationMs;
        return this.realBuilder;
    }

    checkRealDurationMsPresent(): boolean {
        if (this._realDurationMs == null){
            SimMachineResultErrorCollector.reportRealDurationMsInvalid(this);
        }
        return this._realDurationMs != null;
    }

    public duration(duration: number): SimMachineResultBuilder {
        this._duration = duration;
        return this.realBuilder;
    }

    checkDurationPresent(): boolean {
        if (this._duration == null){
            SimMachineResultErrorCollector.reportDurationInvalid(this);
        }
        return this._duration != null;
    }

    public consumption(consumption: number): SimMachineResultBuilder {
        this._consumption = consumption;
        return this.realBuilder;
    }

    checkConsumptionPresent(): boolean {
        if (this._consumption == null){
            SimMachineResultErrorCollector.reportConsumptionInvalid(this);
        }
        return this._consumption != null;
    }

    public throughput(throughput: number): SimMachineResultBuilder {
        this._throughput = throughput;
        return this.realBuilder;
    }

    checkThroughputPresent(): boolean {
        if (this._throughput == null){
            SimMachineResultErrorCollector.reportThroughputInvalid(this);
        }
        return this._throughput != null;
    }

    public async build(): Promise<(SimMachineResult | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addSimMachineResult(this);
            }
            this.simMachineResultObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkSimMachineResultIdPresent() && this.checkSimMachineResultId()), (this.checkMachineNamePresent() && this.checkMachineName())), (this.checkProcessedPackagesCountPresent() && this.checkProcessedPackagesCount())), (this.checkErrorCountPresent() && this.checkErrorCount())), (this.checkDowntimeMsPresent() && this.checkDowntimeMs())), (this.checkSimulatedDurationMsPresent() && this.checkSimulatedDurationMs())), (this.checkRealDurationMsPresent() && this.checkRealDurationMs())), (this.checkDurationPresent() && this.checkDuration())), (this.checkConsumptionPresent() && this.checkConsumption())), (this.checkThroughputPresent() && this.checkThroughput()));
    }
    public  __className: string = "SimMachineResult";
}
SimMachineResultBuilder["__class"] = "dtps.SimMachineResultBuilder";
SimMachineResultBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { SimMachineResultErrorCollector } from 'dtps/SimMachineResultErrorCollector';

