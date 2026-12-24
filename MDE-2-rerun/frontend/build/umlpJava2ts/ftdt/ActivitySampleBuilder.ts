/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ActivitySample } from 'ftdt/ActivitySample';

export class ActivitySampleBuilder extends ActivitySample {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: ActivitySampleBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <ActivitySampleBuilder><unknown>this;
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

    public machineName(machineName: string): ActivitySampleBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            ActivitySampleErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public timestamp(timestamp: Date): ActivitySampleBuilder {
        this._timestamp = timestamp;
        return this.realBuilder;
    }

    checkTimestampPresent(): boolean {
        if (this._timestamp == null){
            ActivitySampleErrorCollector.reportTimestampInvalid(this);
        }
        return this._timestamp != null;
    }

    public running(running: boolean): ActivitySampleBuilder {
        this._running = running;
        return this.realBuilder;
    }

    checkRunningPresent(): boolean {
        if (this._running == null){
            ActivitySampleErrorCollector.reportRunningInvalid(this);
        }
        return this._running != null;
    }

    public simulated(simulated: boolean): ActivitySampleBuilder {
        this._simulated = simulated;
        return this.realBuilder;
    }

    checkSimulatedPresent(): boolean {
        if (this._simulated == null){
            ActivitySampleErrorCollector.reportSimulatedInvalid(this);
        }
        return this._simulated != null;
    }

    public async build(): Promise<(ActivitySample | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addActivitySample(this);
            }
            this.activitySampleObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkMachineNamePresent() && this.checkMachineName()), (this.checkTimestampPresent() && this.checkTimestamp())), (this.checkRunningPresent() && this.checkRunning())), (this.checkSimulatedPresent() && this.checkSimulated()));
    }
    public  __className: string = "ActivitySample";
}
ActivitySampleBuilder["__class"] = "ftdt.ActivitySampleBuilder";
ActivitySampleBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { ActivitySampleErrorCollector } from 'ftdt/ActivitySampleErrorCollector';

