/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';

export class VacuumGripperSnapshotBuilder extends VacuumGripperSnapshot {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: VacuumGripperSnapshotBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <VacuumGripperSnapshotBuilder><unknown>this;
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

    public rotation(rotation: number): VacuumGripperSnapshotBuilder {
        this._rotation = rotation;
        return this.realBuilder;
    }

    checkRotationPresent(): boolean {
        if (this._rotation == null){
            VacuumGripperSnapshotErrorCollector.reportRotationInvalid(this);
        }
        return this._rotation != null;
    }

    public height(height: number): VacuumGripperSnapshotBuilder {
        this._height = height;
        return this.realBuilder;
    }

    checkHeightPresent(): boolean {
        if (this._height == null){
            VacuumGripperSnapshotErrorCollector.reportHeightInvalid(this);
        }
        return this._height != null;
    }

    public forward(forward: number): VacuumGripperSnapshotBuilder {
        this._forward = forward;
        return this.realBuilder;
    }

    checkForwardPresent(): boolean {
        if (this._forward == null){
            VacuumGripperSnapshotErrorCollector.reportForwardInvalid(this);
        }
        return this._forward != null;
    }

    public machineName(machineName: string): VacuumGripperSnapshotBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            VacuumGripperSnapshotErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public state(state: MachineState): VacuumGripperSnapshotBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            VacuumGripperSnapshotErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public timestamp(timestamp: Date): VacuumGripperSnapshotBuilder {
        this._timestamp = timestamp;
        return this.realBuilder;
    }

    checkTimestampPresent(): boolean {
        if (this._timestamp == null){
            VacuumGripperSnapshotErrorCollector.reportTimestampInvalid(this);
        }
        return this._timestamp != null;
    }

    public async build(): Promise<(VacuumGripperSnapshot | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addVacuumGripperSnapshot(this);
            }
            this.vacuumGripperSnapshotObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkRotationPresent() && this.checkRotation()), (this.checkHeightPresent() && this.checkHeight())), (this.checkForwardPresent() && this.checkForward())), (this.checkMachineNamePresent() && this.checkMachineName())), (this.checkStatePresent() && this.checkState())), (this.checkTimestampPresent() && this.checkTimestamp()));
    }
    public  __className: string = "VacuumGripperSnapshot";
}
VacuumGripperSnapshotBuilder["__class"] = "ftdt.VacuumGripperSnapshotBuilder";
VacuumGripperSnapshotBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { VacuumGripperSnapshotErrorCollector } from 'ftdt/VacuumGripperSnapshotErrorCollector';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { MachineState } from 'ftdt/MachineState';

