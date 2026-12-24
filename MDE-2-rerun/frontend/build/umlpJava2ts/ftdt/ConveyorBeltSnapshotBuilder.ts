/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';

export class ConveyorBeltSnapshotBuilder extends ConveyorBeltSnapshot {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: ConveyorBeltSnapshotBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <ConveyorBeltSnapshotBuilder><unknown>this;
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

    public forward(forward: boolean): ConveyorBeltSnapshotBuilder {
        this._forward = forward;
        return this.realBuilder;
    }

    checkForwardPresent(): boolean {
        if (this._forward == null){
            ConveyorBeltSnapshotErrorCollector.reportForwardInvalid(this);
        }
        return this._forward != null;
    }

    public conveyorRunning(conveyorRunning: boolean): ConveyorBeltSnapshotBuilder {
        this._conveyorRunning = conveyorRunning;
        return this.realBuilder;
    }

    checkConveyorRunningPresent(): boolean {
        if (this._conveyorRunning == null){
            ConveyorBeltSnapshotErrorCollector.reportConveyorRunningInvalid(this);
        }
        return this._conveyorRunning != null;
    }

    public machineName(machineName: string): ConveyorBeltSnapshotBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            ConveyorBeltSnapshotErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public state(state: MachineState): ConveyorBeltSnapshotBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            ConveyorBeltSnapshotErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public timestamp(timestamp: Date): ConveyorBeltSnapshotBuilder {
        this._timestamp = timestamp;
        return this.realBuilder;
    }

    checkTimestampPresent(): boolean {
        if (this._timestamp == null){
            ConveyorBeltSnapshotErrorCollector.reportTimestampInvalid(this);
        }
        return this._timestamp != null;
    }

    public async build(): Promise<(ConveyorBeltSnapshot | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addConveyorBeltSnapshot(this);
            }
            this.conveyorBeltSnapshotObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkForwardPresent() && this.checkForward()), (this.checkConveyorRunningPresent() && this.checkConveyorRunning())), (this.checkMachineNamePresent() && this.checkMachineName())), (this.checkStatePresent() && this.checkState())), (this.checkTimestampPresent() && this.checkTimestamp()));
    }
    public  __className: string = "ConveyorBeltSnapshot";
}
ConveyorBeltSnapshotBuilder["__class"] = "ftdt.ConveyorBeltSnapshotBuilder";
ConveyorBeltSnapshotBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { ConveyorBeltSnapshotErrorCollector } from 'ftdt/ConveyorBeltSnapshotErrorCollector';


import { MachineState } from 'ftdt/MachineState';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';

