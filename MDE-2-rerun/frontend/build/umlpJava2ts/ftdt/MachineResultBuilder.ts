/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { MachineResult } from 'ftdt/MachineResult';

export class MachineResultBuilder extends MachineResult {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: MachineResultBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <MachineResultBuilder><unknown>this;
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

    public machineName(machineName: string): MachineResultBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            MachineResultErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public energy(energy: number): MachineResultBuilder {
        this._energy = energy;
        return this.realBuilder;
    }

    checkEnergyPresent(): boolean {
        if (this._energy == null){
            MachineResultErrorCollector.reportEnergyInvalid(this);
        }
        return this._energy != null;
    }

    public overheatingCounter(overheatingCounter: number): MachineResultBuilder {
        this._overheatingCounter = overheatingCounter;
        return this.realBuilder;
    }

    checkOverheatingCounterPresent(): boolean {
        if (this._overheatingCounter == null){
            MachineResultErrorCollector.reportOverheatingCounterInvalid(this);
        }
        return this._overheatingCounter != null;
    }

    public processedSteps(processedSteps: number): MachineResultBuilder {
        this._processedSteps = processedSteps;
        return this.realBuilder;
    }

    checkProcessedStepsPresent(): boolean {
        if (this._processedSteps == null){
            MachineResultErrorCollector.reportProcessedStepsInvalid(this);
        }
        return this._processedSteps != null;
    }

    public async build(): Promise<(MachineResult | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addMachineResult(this);
            }
            this.machineResultObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkMachineNamePresent() && this.checkMachineName()), (this.checkEnergyPresent() && this.checkEnergy())), (this.checkOverheatingCounterPresent() && this.checkOverheatingCounter())), (this.checkProcessedStepsPresent() && this.checkProcessedSteps()));
    }
    public  __className: string = "MachineResult";
}
MachineResultBuilder["__class"] = "ftdt.MachineResultBuilder";
MachineResultBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { MachineResultErrorCollector } from 'ftdt/MachineResultErrorCollector';

