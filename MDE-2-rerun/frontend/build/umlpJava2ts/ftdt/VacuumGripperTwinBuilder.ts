/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';

export class VacuumGripperTwinBuilder extends VacuumGripperTwin {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: VacuumGripperTwinBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <VacuumGripperTwinBuilder><unknown>this;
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

    public rotation(rotation: number): VacuumGripperTwinBuilder {
        this._rotation = rotation;
        return this.realBuilder;
    }

    checkRotationPresent(): boolean {
        if (this._rotation == null){
            VacuumGripperTwinErrorCollector.reportRotationInvalid(this);
        }
        return this._rotation != null;
    }

    public height(height: number): VacuumGripperTwinBuilder {
        this._height = height;
        return this.realBuilder;
    }

    checkHeightPresent(): boolean {
        if (this._height == null){
            VacuumGripperTwinErrorCollector.reportHeightInvalid(this);
        }
        return this._height != null;
    }

    public forward(forward: number): VacuumGripperTwinBuilder {
        this._forward = forward;
        return this.realBuilder;
    }

    checkForwardPresent(): boolean {
        if (this._forward == null){
            VacuumGripperTwinErrorCollector.reportForwardInvalid(this);
        }
        return this._forward != null;
    }

    public machineName(machineName: string): VacuumGripperTwinBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            VacuumGripperTwinErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public state(state: MachineState): VacuumGripperTwinBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            VacuumGripperTwinErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public timestamp(timestamp: Date): VacuumGripperTwinBuilder {
        this._timestamp = timestamp;
        return this.realBuilder;
    }

    checkTimestampPresent(): boolean {
        if (this._timestamp == null){
            VacuumGripperTwinErrorCollector.reportTimestampInvalid(this);
        }
        return this._timestamp != null;
    }

    public async build(): Promise<(VacuumGripperTwin | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addVacuumGripperTwin(this);
            }
            this.vacuumGripperTwinObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkRotationPresent() && this.checkRotation()), (this.checkHeightPresent() && this.checkHeight())), (this.checkForwardPresent() && this.checkForward())), (this.checkMachineNamePresent() && this.checkMachineName())), (this.checkStatePresent() && this.checkState())), (this.checkTimestampPresent() && this.checkTimestamp()));
    }
    public  __className: string = "VacuumGripperTwin";
}
VacuumGripperTwinBuilder["__class"] = "ftdt.VacuumGripperTwinBuilder";
VacuumGripperTwinBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { VacuumGripperTwinErrorCollector } from 'ftdt/VacuumGripperTwinErrorCollector';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { MachineState } from 'ftdt/MachineState';

