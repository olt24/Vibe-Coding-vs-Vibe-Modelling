/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';

export class SortingLineSnapshotBuilder extends SortingLineSnapshot {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SortingLineSnapshotBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SortingLineSnapshotBuilder><unknown>this;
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

    public conveyorRunning(conveyorRunning: boolean): SortingLineSnapshotBuilder {
        this._conveyorRunning = conveyorRunning;
        return this.realBuilder;
    }

    checkConveyorRunningPresent(): boolean {
        if (this._conveyorRunning == null){
            SortingLineSnapshotErrorCollector.reportConveyorRunningInvalid(this);
        }
        return this._conveyorRunning != null;
    }

    public colorPresent(colorPresent: Colour): SortingLineSnapshotBuilder {
        this._colorPresent = colorPresent;
        return this.realBuilder;
    }

    checkColorPresentPresent(): boolean {
        if (this._colorPresent == null){
            SortingLineSnapshotErrorCollector.reportColorPresentInvalid(this);
        }
        return this._colorPresent != null;
    }

    public ejectedToBranch(ejectedToBranch: Branch): SortingLineSnapshotBuilder {
        this._ejectedToBranch = ejectedToBranch;
        return this.realBuilder;
    }

    checkEjectedToBranchPresent(): boolean {
        if (this._ejectedToBranch == null){
            SortingLineSnapshotErrorCollector.reportEjectedToBranchInvalid(this);
        }
        return this._ejectedToBranch != null;
    }

    public machineName(machineName: string): SortingLineSnapshotBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            SortingLineSnapshotErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public state(state: MachineState): SortingLineSnapshotBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            SortingLineSnapshotErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public timestamp(timestamp: Date): SortingLineSnapshotBuilder {
        this._timestamp = timestamp;
        return this.realBuilder;
    }

    checkTimestampPresent(): boolean {
        if (this._timestamp == null){
            SortingLineSnapshotErrorCollector.reportTimestampInvalid(this);
        }
        return this._timestamp != null;
    }

    public async build(): Promise<(SortingLineSnapshot | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addSortingLineSnapshot(this);
            }
            this.sortingLineSnapshotObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkConveyorRunningPresent() && this.checkConveyorRunning()), (this.checkColorPresentPresent() && this.checkColorPresent())), (this.checkEjectedToBranchPresent() && this.checkEjectedToBranch())), (this.checkMachineNamePresent() && this.checkMachineName())), (this.checkStatePresent() && this.checkState())), (this.checkTimestampPresent() && this.checkTimestamp()));
    }
    public  __className: string = "SortingLineSnapshot";
}
SortingLineSnapshotBuilder["__class"] = "ftdt.SortingLineSnapshotBuilder";
SortingLineSnapshotBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SortingLineSnapshotErrorCollector } from 'ftdt/SortingLineSnapshotErrorCollector';


import { SortingLineData } from 'ftdt/SortingLineData';


import { MachineState } from 'ftdt/MachineState';


import { Colour } from 'ftdt/Colour';


import { Branch } from 'ftdt/Branch';

