/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimulatedSample } from 'ftdt/SimulatedSample';

export class SimulatedSampleBuilder extends SimulatedSample {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimulatedSampleBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimulatedSampleBuilder><unknown>this;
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

    public machineName(machineName: string): SimulatedSampleBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            SimulatedSampleErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public timestamp(timestamp: Date): SimulatedSampleBuilder {
        this._timestamp = timestamp;
        return this.realBuilder;
    }

    checkTimestampPresent(): boolean {
        if (this._timestamp == null){
            SimulatedSampleErrorCollector.reportTimestampInvalid(this);
        }
        return this._timestamp != null;
    }

    public running(running: boolean): SimulatedSampleBuilder {
        this._running = running;
        return this.realBuilder;
    }

    checkRunningPresent(): boolean {
        if (this._running == null){
            SimulatedSampleErrorCollector.reportRunningInvalid(this);
        }
        return this._running != null;
    }

    public async build(): Promise<(SimulatedSample | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addSimulatedSample(this);
            }
            this.simulatedSampleObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkMachineNamePresent() && this.checkMachineName()), (this.checkTimestampPresent() && this.checkTimestamp())), (this.checkRunningPresent() && this.checkRunning()));
    }
    public  __className: string = "SimulatedSample";
}
SimulatedSampleBuilder["__class"] = "ftdt.SimulatedSampleBuilder";
SimulatedSampleBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SimulatedSampleErrorCollector } from 'ftdt/SimulatedSampleErrorCollector';

